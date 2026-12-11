import { DMFAS_EMAIL } from '../helpers/constants.js';
import './ContactPrompt.css';

/** Bold prompt followed by the DMFAS contact address. */
export default function ContactPrompt({ label }) {
  return (
    <div className="dmfas-contact-prompt">
      <strong>{label}</strong>
      <a href={`mailto:${DMFAS_EMAIL}`}>{DMFAS_EMAIL}</a>
    </div>
  );
}
