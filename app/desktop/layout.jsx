
import '../../styles/globals.css'
import { Footer } from '../../components/footer';
import { Header } from '../../components/header';

import DesktopNav  from 'components/navbars/desktop-nav';

export const metadata = {
    title: 'Desktop View | DOCDO',
    description: 'This is the desktop version of the DOCDO application.',
};

export default function DesktopLayout({ children }) {
    return (
        
        <div className="relative flex flex-col w-[95%] grow mx-auto grow">
            <DesktopNav className={`mt-2`}/>
            {children}
            <Footer />
        </div>
        
    );
}
