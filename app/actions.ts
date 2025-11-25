'use server';

import {
  createSubdomainRecord,
  deleteSubdomainRecord,
  getSubdomainData,
  isValidIcon
} from '@/lib/subdomains';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { rootDomain, protocol } from '@/lib/utils';

export async function createSubdomainAction(
  prevState: any,
  formData: FormData
) {
  const subdomain = formData.get('subdomain') as string;
  const icon = formData.get('icon') as string;

  if (!subdomain || !icon) {
    return { success: false, error: 'Subdomain and icon are required' };
  }

  if (!isValidIcon(icon)) {
    return {
      subdomain,
      icon,
      success: false,
      error: 'Please enter a valid emoji (maximum 10 characters)'
    };
  }

  const sanitizedSubdomain = subdomain.toLowerCase().replace(/[^a-z0-9-]/g, '');

  if (sanitizedSubdomain !== subdomain) {
    return {
      subdomain,
      icon,
      success: false,
      error:
        'Subdomain can only have lowercase letters, numbers, and hyphens. Please try again.'
    };
  }

  const subdomainAlreadyExists = await getSubdomainData(sanitizedSubdomain);
  if (subdomainAlreadyExists) {
    return {
      subdomain,
      icon,
      success: false,
      error: 'This subdomain is already taken'
    };
  }

  try {
    await createSubdomainRecord(sanitizedSubdomain, icon);
  } catch (error: unknown) {
    return {
      subdomain,
      icon,
      success: false,
      error: error instanceof Error ? error.message : 'Failed to create subdomain'
    };
  }

  redirect(`${protocol}://${sanitizedSubdomain}.${rootDomain}`);
}

export async function deleteSubdomainAction(prevState: any, formData: FormData) {
  const rawSubdomain = formData.get('subdomain');

  if (!rawSubdomain || typeof rawSubdomain !== 'string') {
    return { error: 'Invalid subdomain' };
  }

  try {
    await deleteSubdomainRecord(rawSubdomain);
  } catch (error: unknown) {
    return {
      error: error instanceof Error ? error.message : 'Failed to delete subdomain'
    };
  }
  revalidatePath('/admin');
  return { success: 'Domain deleted successfully' };
}
