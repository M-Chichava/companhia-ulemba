import LegalPage from '@/components/sections/legal/LegalPage';
import { cookiePolicy } from '@/data/legal';

function CookiePolicy() {
  return <LegalPage page="cookies" document={cookiePolicy} />;
}

export default CookiePolicy;
