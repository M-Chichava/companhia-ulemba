import LegalPage from '@/components/sections/legal/LegalPage';
import { privacyPolicy } from '@/data/legal';

function PrivacyPolicy() {
  return <LegalPage page="privacy" document={privacyPolicy} />;
}

export default PrivacyPolicy;
