// 3. CSS Modules: 파일 이름이 .module.css이면 클래스 이름 뒤에 고유한 글자가 붙어 겹치지 않는다.
import styles from './ModuleCard.module.css';

function ModuleCard() {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>CSS Modules</h3>
      <p>클래스 이름: {styles.title}</p>
    </div>
  );
}

export default ModuleCard;
