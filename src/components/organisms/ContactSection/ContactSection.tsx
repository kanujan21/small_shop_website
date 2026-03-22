import React from 'react';
import styles from './ContactSection.module.css';
import ContactItem from '../../molecules/ContactItem/ContactItem';
import Input from '../../atoms/Input/Input';
import Button from '../../atoms/Button/Button';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.info}>
            <h2 className={styles.title}>Let's <span className={styles.accentText}>Connect</span></h2>
            <p className={styles.subtitle}>Have questions? We'd love to hear from you.</p>

            <div className={styles.items}>
              <ContactItem icon="📞" label="Phone" value="+94 77 123 4567" />
              <ContactItem icon="✉️" label="Email" value="hello@srilankanshop.lk" />
              <ContactItem icon="📍" label="Address" value="45 Galle Road, Colombo 03, Sri Lanka" />
            </div>

            <div className={styles.mapContainer}>
              <iframe
                title="Shop Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.622146955074!2d79.8488!3d6.9271!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae259410e5b379b%3A0x67396658f8e833!2sColombo%2003!5e0!3m2!1sen!2slk!4v1711099999999!5m2!1sen!2slk"
                className={styles.map}
                loading="lazy"
              ></iframe>
            </div>
          </div>

          <div className={`${styles.formWrapper} glass`}>
            <h3>Send a Message</h3>
            <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
              <Input label="Your Name" name="name" placeholder="John Doe" required />
              <Input label="Email Address" name="email" type="email" placeholder="john@example.com" required />
              <Input label="How can we help?" name="message" type="textarea" placeholder="Describe your inquiry..." required />
              <Button type="submit" size="lg">Send Message</Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
