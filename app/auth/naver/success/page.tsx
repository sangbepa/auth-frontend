'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default function NaverSuccessPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
    const [errorMessage, setErrorMessage] = useState<string>('');

    useEffect(() => {
        const accessToken = searchParams.get('accessToken');
        const refreshToken = searchParams.get('refreshToken');
        const userStr = searchParams.get('user');
        const error = searchParams.get('error');

        if (error) {
            setStatus('error');
            setErrorMessage(error || '네이버 로그인에 실패했습니다.');
            return;
        }

        if (accessToken) {
            // 토큰 저장
            localStorage.setItem('accessToken', accessToken);

            if (refreshToken) {
                localStorage.setItem('refreshToken', refreshToken);
            }

            // 사용자 정보 저장
            if (userStr) {
                try {
                    const user = JSON.parse(decodeURIComponent(userStr));
                    localStorage.setItem('user', JSON.stringify(user));
                } catch (e) {
                    console.warn('Failed to parse user data:', e);
                }
            }

            setStatus('success');
            // 대시보드로 리다이렉트
            setTimeout(() => {
                router.push('/dashboard');
            }, 1000);
        } else {
            // 쿠키에서 토큰 확인 (백엔드가 쿠키로 설정한 경우)
            // document.cookie를 파싱하여 토큰 확인
            const cookies = document.cookie.split(';');
            const tokenCookie = cookies.find(c => c.trim().startsWith('accessToken='));

            if (tokenCookie) {
                const tokenValue = tokenCookie.split('=')[1];
                localStorage.setItem('accessToken', tokenValue);
                setStatus('success');
                setTimeout(() => {
                    router.push('/dashboard');
                }, 1000);
            } else {
                setStatus('error');
                setErrorMessage('토큰을 받지 못했습니다. 다시 시도해주세요.');
            }
        }
    }, [searchParams, router]);

    if (status === 'loading') {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white p-4">
                <div className="text-center space-y-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
                    <p className="text-lg text-gray-600">로그인 처리 중...</p>
                </div>
            </div>
        );
    }

    if (status === 'error') {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white p-4">
                <div className="text-center space-y-6 max-w-md">
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold text-red-600">로그인 실패</h1>
                        <p className="text-lg text-gray-600">{errorMessage}</p>
                    </div>
                    <Button onClick={() => router.push('/')} variant="outline">
                        홈으로 돌아가기
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white p-4">
            <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
                <p className="text-lg text-gray-600">로그인 성공! 대시보드로 이동합니다...</p>
            </div>
        </div>
    );
}

