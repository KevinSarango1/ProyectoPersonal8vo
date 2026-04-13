import styles from './styles.module.css';

export const Button = ({ variant = 'primary', size = 'md', children, ...props }) => {
  return <button className={`${styles.button} ${styles[variant]} ${styles[size]}`} {...props}>{children}</button>;
};

export const Input = ({ error, ...props }) => {
  return (
    <div className={styles.inputWrapper}>
      <input className={`${styles.input} ${error ? styles.error : ''}`} {...props} />
      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  );
};

export const Card = ({ children, ...props }) => {
  return <div className={styles.card} {...props}>{children}</div>;
};

export const Container = ({ children, ...props }) => {
  return <div className={styles.container} {...props}>{children}</div>;
};

export const Loader = () => (
  <div className={styles.loader}>
    <div className={styles.spinner}></div>
    <p>Cargando...</p>
  </div>
);

export const Alert = ({ type = 'info', message, onClose }) => {
  return (
    <div className={`${styles.alert} ${styles[type]}`}>
      {message}
      {onClose && <button onClick={onClose} className={styles.alertClose}>×</button>}
    </div>
  );
};
