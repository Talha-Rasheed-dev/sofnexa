import { useNavigate } from 'react-router-dom';

/** Renders CMS HTML. Same-site links inside it navigate without a full page reload. */
export default function Html({ html, className = 'article' }) {
  const navigate = useNavigate();
  const onClick = (e) => {
    const a = e.target.closest && e.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (href.startsWith('/') && !href.startsWith('//') && !e.metaKey && !e.ctrlKey && a.target !== '_blank') {
      e.preventDefault();
      navigate(href);
    }
  };
  return <div className={className} onClick={onClick} dangerouslySetInnerHTML={{ __html: html || '' }} />;
}
