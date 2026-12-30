// 2-5 2단계: 1단계의 컴포넌트를 components 폴더의 파일로 옮기고 import로 가져온다.
// 다른 파일의 컴포넌트를 import로 가져와 쓴다.
import MenuHeader from './components/MenuHeader.jsx';
import MenuItem from './components/MenuItem.jsx';

function MenuPage() {
  return (
    <main>
      <MenuHeader />
      <MenuItem />
    </main>
  );
}

export default MenuPage;
