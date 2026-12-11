import styles from './VisuallyHidden.module.css';

function VisuallyHidden({ as: Tag = 'span', children, ...props }) {
  return (
    <Tag className={styles.visuallyHidden} {...props}>
      {children}
    </Tag>
  );
}

export default VisuallyHidden;
