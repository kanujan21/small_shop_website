import PageHeader from '../components/molecules/PageHeader/PageHeader';
import ContactSection from '../components/organisms/ContactSection/ContactSection';

const ContactPage: React.FC = () => {
  return (
    <>
      <PageHeader 
        title="Get in Touch" 
        subtitle="Have questions about our products or want to place a custom order? We're here to help." 
      />
      <ContactSection />
    </>
  );
};

export default ContactPage;
