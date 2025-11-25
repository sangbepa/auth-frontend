'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default function NaverErrorPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const error = searchParams.get('error') || '네이버 로그인에 실패했습니다.';

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white p-4">
            <div className="text-center space-y-6 max-w-md">
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold text-red-600">로그인 실패</h1>
                    <p className="text-lg text-gray-600">{error}</p>
                </div>
                <div className="space-y-2">
                    <Button onClick={() => router.push('/')} variant="default" className="w-full">
                        홈으로 돌아가기
                    </Button>
                    <Button onClick={() => router.push('/')} variant="outline" className="w-full">
                        다시 로그인하기
                    </Button>
                </div>
            </div>
        </div>
    );
}

