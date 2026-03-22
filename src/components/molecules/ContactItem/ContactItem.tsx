import React from 'react';
import styles from './ContactItem.module.css';

interface ContactItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const ContactItem: React.FC<ContactItemProps> = ({ icon, label, value }) => {
  return (
    <div className={styles.item}>
      <div className={styles.iconContainer}>{icon}</div>
      <div className={styles.info}>
        <span className={styles.label}>{label}</span>
        <span className={styles.value}>{value}</span>
      </div>
    </div>
  );
};

export default ContactItem;
