'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

export function LoginButtons() {
  const [isKakaoLoading, setIsKakaoLoading] = useState(false);
  const [isNaverLoading, setIsNaverLoading] = useState(false);

  const handleGoogleLogin = () => {
    // TODO: 구글 로그인 구현
    console.log('Google login');
  };

  const handleKakaoLogin = () => {
    setIsKakaoLoading(true);
    try {
      const apiBaseUrl = process.env.NEXT_PUBLIC_AUTH_API_BASE_URL || 'http://localhost:7070';
      // Spring Security OAuth2 리다이렉트 플로우 사용
      // 브라우저를 백엔드 OAuth 시작 URL로 직접 이동
      window.location.href = `${apiBaseUrl}/oauth2/authorization/kakao`;
    } catch (error) {
      console.error('Kakao login error:', error);
      alert('카카오 로그인 시작에 실패했습니다.');
      setIsKakaoLoading(false);
    }
    // 리다이렉트되면 이 함수 실행이 끝나므로 finally는 의미 없음
  };

  const handleNaverLogin = () => {
    setIsNaverLoading(true);
    try {
      const apiBaseUrl = process.env.NEXT_PUBLIC_AUTH_API_BASE_URL || 'http://localhost:7070';
      // Spring Security OAuth2 리다이렉트 플로우 사용
      // 브라우저를 백엔드 OAuth 시작 URL로 직접 이동
      window.location.href = `${apiBaseUrl}/oauth2/authorization/naver`;
    } catch (error) {
      console.error('Naver login error:', error);
      alert('네이버 로그인 시작에 실패했습니다.');
      setIsNaverLoading(false);
    }
    // 리다이렉트되면 이 함수 실행이 끝나므로 finally는 의미 없음
  };

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium text-gray-700 text-center">
        소셜 로그인
      </p>
      <div className="grid grid-cols-3 gap-2">
        <Button
          type="button"
          className="bg-[#4285F4] hover:bg-[#357AE8] text-white"
          onClick={handleGoogleLogin}
        >
          구글
        </Button>
        <Button
          type="button"
          className="bg-[#FEE500] hover:bg-[#FDD835] text-[#000000] disabled:opacity-50"
          onClick={handleKakaoLogin}
          disabled={isKakaoLoading}
        >
          {isKakaoLoading ? '로그인 중...' : '카카오'}
        </Button>
        <Button
          type="button"
          className="bg-[#03C75A] hover:bg-[#02B350] text-white disabled:opacity-50"
          onClick={handleNaverLogin}
          disabled={isNaverLoading}
        >
          {isNaverLoading ? '로그인 중...' : '네이버'}
        </Button>
      </div>
    </div>
  );
}

