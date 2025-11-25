'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

type User = {
    id: string;
    email: string;
    nickname: string;
};

export default function DashboardPage() {
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        // localStorage에서 사용자 정보 가져오기
        const userStr = localStorage.getItem('user');
        if (userStr) {
            try {
                setUser(JSON.parse(userStr));
            } catch (error) {
                console.error('Failed to parse user data:', error);
            }
        }
    }, []);

    const handleLogout = () => {
        // 토큰 및 사용자 정보 제거
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        router.push('/');
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white p-4">
            <div className="text-center space-y-6">
                <div className="space-y-4">
                    <h1 className="text-5xl font-bold text-gray-900">
                        카카오 로그인이 성공했습니다
                    </h1>
                    {user && (
                        <div className="space-y-2">
                            <p className="text-xl text-gray-600">
                                환영합니다, {user.nickname}님!
                            </p>
                            <p className="text-sm text-gray-500">
                                {user.email}
                            </p>
                        </div>
                    )}
                    {!user && (
                        <p className="text-xl text-gray-600">
                            환영합니다!
                        </p>
                    )}
                </div>

                <div className="pt-4">
                    <Button
                        onClick={handleLogout}
                        variant="outline"
                        size="lg"
                        className="min-w-[120px]"
                    >
                        로그아웃
                    </Button>
                </div>
            </div>
        </div>
    );
}

