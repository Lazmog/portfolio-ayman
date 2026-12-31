import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import emailjs from 'emailjs-com';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Loader2,
  Send,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { PROFILE } from '../../data/profile';
import { MOTION_EASE } from '../../config/motion';
import { useApp } from '../../context/AppContext';
import { MonogramStage } from '../../three/MonogramStage';
import { Magnetic } from '../ui/Magnetic';
import { SplitReveal } from '../ui/TextReveal';

gsap.registerPlugin(ScrollTrigger);

export const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const { reducedMotion, sceneStateRef, scrollToSection, showToast, setTerminalOpen } = useApp();

  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    user_name: '',
    user_email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<typeof formState>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  // Reassemble the 3D AH Monogram progressively as the user enters the Contact finale
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (reducedMotion) {
      sceneStateRef.current.contactEnterProgress = 1;
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        end: 'top 20%',
        scrub: true,
        onUpdate: (self) => {
          sceneStateRef.current.contactEnterProgress = self.progress;
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion, sceneStateRef]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      showToast('Adresse e-mail copiée dans le presse-papiers');
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      showToast(PROFILE.email);
    }
  };

  const validate = () => {
    const nextErrors: Partial<typeof formState> = {};
    if (formState.user_name.trim().length < 2) {
      nextErrors.user_name = 'Veuillez indiquer votre nom (2 caractères minimum).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.user_email.trim())) {
      nextErrors.user_email = 'Veuillez saisir une adresse e-mail valide.';
    }
    if (formState.message.trim().length < 10) {
      nextErrors.message = 'Votre message doit contenir au moins 10 caractères.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate() || !formRef.current) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const userId = import.meta.env.VITE_EMAILJS_USER_ID;

    if (!serviceId || !templateId || !userId) {
      setStatus('error');
      setFeedbackMsg(
        `Configuration d'envoi indisponible. Vous pouvez m'écrire directement à ${PROFILE.email}.`
      );
      return;
    }

    setStatus('sending');
    setFeedbackMsg('');

    try {
      emailjs.init(userId);
      await emailjs.sendForm(serviceId, templateId, formRef.current, userId);
      setStatus('success');
      setFeedbackMsg('Message envoyé avec succès. Je vous répondrai rapidement.');
      setFormState({ user_name: '', user_email: '', message: '' });
      setErrors({});
      showToast('Message envoyé avec succès');
    } catch {
      setStatus('error');
      setFeedbackMsg(
        `L'envoi a échoué pour le moment. Vous pouvez me contacter directement à ${PROFILE.email}.`
      );
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="contact-section"
      data-arch-label="section#contact · FinaleReassembly"
    >
      <div className="container">
        <div className="contact-finale-header">
          <span className="section-kicker">05 · Générique &amp; Contact</span>
          <h2 className="contact-monumental-title">
            <SplitReveal text="Construisons quelque" />{' '}
            <SplitReveal text="chose ensemble." delay={0.14} gradient />
          </h2>
        </div>

        <div className="contact-grid">
          {/* Left: Direct Channels + Reassembling 3D AH Monogram */}
          <div className="contact-left-col">
            <div className="contact-email-card">
              <span className="mono-label">CONTACT DIRECT</span>
              <a href={`mailto:${PROFILE.email}`} className="contact-email-link">
                {PROFILE.email}
              </a>
              <div className="contact-email-actions">
                <button
                  type="button"
                  className={`copy-email-btn ${copied ? 'is-copied' : ''}`}
                  onClick={handleCopyEmail}
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied ? 'Copié dans le presse-papiers' : 'Copier l’adresse'}</span>
                </button>
              </div>
            </div>

            <div className="contact-links-row">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-channel-tile"
              >
                <FaLinkedin size={18} />
                <div>
                  <strong>LinkedIn</strong>
                  <span className="mono-label">Profil professionnel</span>
                </div>
                <ArrowUpRight size={15} className="tile-arrow" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="contact-channel-tile"
              >
                <FaGithub size={18} />
                <div>
                  <strong>GitHub</strong>
                  <span className="mono-label">@Lazmog</span>
                </div>
                <ArrowUpRight size={15} className="tile-arrow" />
              </a>

              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFilename}
                className="contact-channel-tile"
              >
                <Download size={18} />
                <div>
                  <strong>Curriculum Vitae</strong>
                  <span className="mono-label">Télécharger (PDF)</span>
                </div>
                <ArrowUpRight size={15} className="tile-arrow" />
              </a>
            </div>

            {/* Finale Reassembling 3D AH Monogram */}
            <div
              className="contact-monogram-stage"
              data-arch-label="<Monogram3D · FinaleReassembly />"
            >
              <MonogramStage mode="contact" />
              <span className="contact-monogram-caption mono-label">
                AH // RÉASSEMBLAGE FINAL
              </span>
            </div>
          </div>

          {/* Right: Accessible Floating-Label EmailJS Form */}
          <div className="contact-form-panel">
            <div className="contact-form-head">
              <span className="mono-label">TRANSMISSION // EMAILJS</span>
              <h3>Envoyer un message</h3>
              <p>
                Une question technique, une opportunité en ingénierie systèmes / cybersécurité ou un
                projet à discuter ? Écrivez-moi directement ici.
              </p>
            </div>

            <form ref={formRef} className="architect-form" onSubmit={handleSubmit} noValidate>
              <div className={`floating-field ${errors.user_name ? 'has-error' : ''}`}>
                <input
                  id="contact-name"
                  name="user_name"
                  type="text"
                  placeholder=" "
                  required
                  value={formState.user_name}
                  onChange={(e) => {
                    setFormState((s) => ({ ...s, user_name: e.target.value }));
                    if (errors.user_name) setErrors((er) => ({ ...er, user_name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.user_name)}
                  aria-describedby={errors.user_name ? 'err-name' : undefined}
                />
                <label htmlFor="contact-name">Votre nom</label>
                <span className="field-focus-line" aria-hidden="true" />
                {errors.user_name && (
                  <span id="err-name" className="field-error" role="alert">
                    {errors.user_name}
                  </span>
                )}
              </div>

              <div className={`floating-field ${errors.user_email ? 'has-error' : ''}`}>
                <input
                  id="contact-email"
                  name="user_email"
                  type="email"
                  placeholder=" "
                  required
                  value={formState.user_email}
                  onChange={(e) => {
                    setFormState((s) => ({ ...s, user_email: e.target.value }));
                    if (errors.user_email) setErrors((er) => ({ ...er, user_email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.user_email)}
                  aria-describedby={errors.user_email ? 'err-email' : undefined}
                />
                <label htmlFor="contact-email">Votre adresse e-mail</label>
                <span className="field-focus-line" aria-hidden="true" />
                {errors.user_email && (
                  <span id="err-email" className="field-error" role="alert">
                    {errors.user_email}
                  </span>
                )}
              </div>

              <div className={`floating-field floating-field--textarea ${errors.message ? 'has-error' : ''}`}>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder=" "
                  required
                  value={formState.message}
                  onChange={(e) => {
                    setFormState((s) => ({ ...s, message: e.target.value }));
                    if (errors.message) setErrors((er) => ({ ...er, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'err-msg' : undefined}
                />
                <label htmlFor="contact-message">Votre message</label>
                <span className="field-focus-line" aria-hidden="true" />
                {errors.message && (
                  <span id="err-msg" className="field-error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              <div className="form-submit-row">
                <Magnetic cursorVariant="pointer" cursorLabel="Envoyer">
                  <button
                    type="submit"
                    className="btn-primary-architect form-submit-btn"
                    disabled={status === 'sending'}
                  >
                    <span className="btn-fill" aria-hidden="true" />
                    <span className="btn-label">
                      {status === 'sending' ? 'Envoi en cours...' : 'Envoyer le message'}
                    </span>
                    {status === 'sending' ? (
                      <Loader2 size={16} className="btn-arrow spin-icon" />
                    ) : (
                      <Send size={15} className="btn-arrow" />
                    )}
                  </button>
                </Magnetic>
              </div>

              <AnimatePresence>
                {feedbackMsg && (
                  <motion.div
                    className={`form-feedback form-feedback--${status}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: MOTION_EASE.expoOut }}
                    role="status"
                  >
                    {feedbackMsg}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>

        {/* Minimalist Closing Credits Footer */}
        <footer className="site-footer">
          <div className="footer-left">
            <span className="footer-signature">AYMAN HMIMDI</span>
            <span className="mono-label">
              © {new Date().getFullYear()} · LYON, FRANCE · TOUS DROITS RÉSERVÉS
            </span>
          </div>

          <div className="footer-right">
            <button
              type="button"
              className="editorial-link"
              onClick={() => setTerminalOpen(true)}
            >
              Ouvrir le terminal
            </button>
            <Magnetic cursorVariant="pointer" cursorLabel="Haut">
              <button
                type="button"
                className="back-to-top-btn"
                onClick={() => scrollToSection('accueil')}
                aria-label="Retour en haut de la page"
              >
                <span className="mono-label">Retour en haut</span>
                <ArrowUp size={15} />
              </button>
            </Magnetic>
          </div>
        </footer>
      </div>
    </section>
  );
};
