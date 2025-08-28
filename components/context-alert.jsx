import { getNetlifyContext } from 'utils';
import { Alert } from './alert';
import { Markdown } from './markdown';

const noNetlifyContextAlert = `
For full functionality, either run this site locally via \`netlify dev\`
([see docs](https://docs.netlify.com/cli/local-development/")) or deploy it to Netlify.
`;

export function ContextAlert(props) {
    const { addedChecksFunction } = props;
    const ctx = getNetlifyContext();
    console.log('ContextAlert', ctx)
    let markdownText = null;
    if (!ctx) {
        markdownText = noNetlifyContextAlert;
    } else {
        markdownText = ctx;
    }

    return (
            <Alert className={'bg-slate-100'}>
                {markdownText}
            </Alert>
        );
    
}
