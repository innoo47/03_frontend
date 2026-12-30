// 테마에 따른 머리글·본문·바닥글 색
export function themeStyle(isDark) {
  return {
    padding: '8px 16px',
    backgroundColor: isDark ? '#222222' : '#eeeeee',
    color: isDark ? 'white' : 'black',
  };
}

// 테마에 따른 배지 색
export function badgeStyle(isDark) {
  return {
    padding: '2px 8px',
    borderRadius: '8px',
    backgroundColor: isDark ? '#5c4a00' : '#ffe066',
    color: isDark ? 'white' : 'black',
  };
}
