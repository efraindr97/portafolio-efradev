import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  RotateCcw,
  Send,
} from 'lucide-react';
import {
  WMBadge,
  WMButton,
  WMCard,
  WMField,
  WMStatusBanner,
} from '@/components/ui/WatermelonPrimitives';
import { InView, Spotlight } from '@/components/motion/MotionPrimitives';

const CONTACT_EMAIL = 'efrainquesquen0805@gmail.com';
const GITHUB_URL = 'https://github.com/efraindr97';
const LINKEDIN_URL = 'https://www.linkedin.com/in/efrainqr97/';

interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Introduce tu nombre o el de tu empresa.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'El nombre debe tener al menos 2 caracteres.';
  }

  if (!values.email.trim()) {
    errors.email = 'Introduce un correo electrónico de contacto.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'El formato del correo electrónico no es válido.';
  }

  if (!values.message.trim()) {
    errors.message = 'Cuéntame brevemente en qué puedo ayudarte.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Escribe al menos 10 caracteres para contextualizar el mensaje.';
  }

  return errors;
}

function buildMailtoHref(values: ContactFormValues): string {
  const subject = encodeURIComponent(
    `Contacto desde portafolio · ${values.name.trim()}`
  );
  const body = encodeURIComponent(
    `Hola Efraín,\n\nSoy ${values.name.trim()} (${values.email.trim()}).\n\n${values.message.trim()}\n`
  );
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [hasSubmitError, setHasSubmitError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const copyTimerRef = useRef<number | null>(null);
  const submitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API no disponible');
      }
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }

    copyTimerRef.current = window.setTimeout(() => {
      setCopyStatus('idle');
      copyTimerRef.current = null;
    }, 3500);
  };

  const handleFieldChange =
    (field: keyof ContactFormValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const nextValue = event.target.value;
      setValues((prev) => ({ ...prev, [field]: nextValue }));

      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
      if (hasSubmitError) {
        setHasSubmitError(false);
      }
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setHasSubmitError(true);
      const firstInvalidId = validationErrors.name
        ? 'contact-name'
        : validationErrors.email
          ? 'contact-email'
          : 'contact-message';
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    setErrors({});
    setHasSubmitError(false);
    setIsSubmitting(true);

    const preparedHref = buildMailtoHref(values);

    submitTimerRef.current = window.setTimeout(() => {
      setIsSubmitting(false);
      setMailtoHref(preparedHref);

      // Abre el cliente de correo del usuario de forma segura
      const tempLink = document.createElement('a');
      tempLink.href = preparedHref;
      tempLink.rel = 'noopener noreferrer';
      tempLink.click();

      submitTimerRef.current = null;
    }, 450);
  };

  const handleResetForm = () => {
    setValues({ name: '', email: '', message: '' });
    setErrors({});
    setHasSubmitError(false);
    setMailtoHref(null);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Columna izquierda: información directa */}
          <InView className="lg:col-span-5">
            <WMCard
              as="div"
              padding="lg"
              className="scroll-reveal relative flex h-full flex-col justify-between overflow-hidden"
            >
              <Spotlight tone="dual" size={300} />

              <div className="relative z-10 space-y-5">
                <WMBadge variant="fuchsia" dot>
                  Contacto
                </WMBadge>

                <h2
                  id="contact-heading"
                  className="text-[var(--text-h2)] font-bold leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] text-ink"
                >
                  Hablemos de tu{' '}
                  <span className="wm-gradient-text">próximo proyecto</span>
                </h2>

                <p className="text-[var(--text-body)] leading-[var(--leading-normal)] text-ink-secondary">
                  Disponible para roles Frontend / FullStack y colaboraciones de producto web.
                  Escríbeme por formulario o copia mi correo directo.
                </p>

                <div className="space-y-4 border-t border-border-subtle pt-5">
                  <div className="space-y-2.5">
                    <p className="font-mono text-xs uppercase tracking-[var(--tracking-wide)] text-ink-muted">
                      Correo electrónico
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="inline-flex items-center gap-2 text-[var(--text-sm)] font-semibold text-ink transition-colors hover:text-brand-fuchsia-text break-all"
                      >
                        <Mail
                          className="h-4 w-4 shrink-0 text-brand-fuchsia-text"
                          aria-hidden="true"
                        />
                        <span>{CONTACT_EMAIL}</span>
                      </a>
                    </div>

                    <div className="pt-1">
                      <WMButton
                        variant="secondary"
                        size="sm"
                        onClick={handleCopyEmail}
                        aria-label="Copiar correo electrónico al portapapeles"
                      >
                        {copyStatus === 'copied' ? (
                          <>
                            <Check
                              className="h-4 w-4 text-state-success"
                              aria-hidden="true"
                            />
                            <span>Correo copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" aria-hidden="true" />
                            <span>Copiar correo</span>
                          </>
                        )}
                      </WMButton>
                    </div>

                    {copyStatus === 'copied' && (
                      <WMStatusBanner
                        variant="success"
                        title="Copiado al portapapeles"
                        message={`${CONTACT_EMAIL} está listo para pegar.`}
                      />
                    )}

                    {copyStatus === 'error' && (
                      <WMStatusBanner
                        variant="error"
                        title="No se pudo acceder al portapapeles"
                        message={`Tu navegador bloqueó el copiado automático. Puedes copiarlo manualmente: ${CONTACT_EMAIL}`}
                      />
                    )}
                  </div>

                  <div className="space-y-1.5 border-t border-border-subtle pt-4">
                    <p className="font-mono text-xs uppercase tracking-[var(--tracking-wide)] text-ink-muted">
                      Ubicación
                    </p>
                    <p className="flex items-center gap-2 text-[var(--text-sm)] font-semibold text-ink">
                      <MapPin
                        className="h-4 w-4 shrink-0 text-brand-electric-text"
                        aria-hidden="true"
                      />
                      <span>Madrid, España</span>
                    </p>
                    <p className="text-xs text-ink-muted">
                      CET · Remoto / Híbrido
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap gap-3 border-t border-border-subtle pt-5">
                <WMButton
                  as="a"
                  variant="secondary"
                  size="sm"
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir perfil de GitHub de EfrainDev (se abre en una nueva pestaña)"
                  className="flex-1"
                >
                  <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
                </WMButton>

                <WMButton
                  as="a"
                  variant="secondary"
                  size="sm"
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir perfil de LinkedIn de EfrainDev (se abre en una nueva pestaña)"
                  className="flex-1"
                >
                  <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
                </WMButton>
              </div>
            </WMCard>
          </InView>

          {/* Columna derecha: formulario completo */}
          <InView delay={0.08} className="lg:col-span-7">
            <WMCard
              as="div"
              padding="lg"
              elevated
              className="scroll-reveal relative h-full overflow-hidden"
            >
              <Spotlight tone="electric" size={320} />

              <div className="relative z-10 space-y-6">
                <div className="space-y-1.5">
                  <h3 className="text-[var(--text-h3)] font-bold tracking-[var(--tracking-tight)] text-ink">
                    Envíame un mensaje
                  </h3>
                  <p className="text-[var(--text-sm)] text-ink-muted">
                    Completa los campos y abriré tu cliente de correo con el mensaje ya
                    estructurado.
                  </p>
                </div>

                {mailtoHref ? (
                  <div className="space-y-5">
                    <WMStatusBanner
                      variant="success"
                      title="¡Mensaje preparado!"
                      message="Se ha generado el correo con tus datos y se intentó abrir tu cliente de correo. Si no se abrió automáticamente, usa el botón de respaldo."
                    />

                    <div className="flex flex-wrap gap-3">
                      <WMButton
                        as="a"
                        variant="electric"
                        href={mailtoHref}
                        rel="noopener noreferrer"
                      >
                        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Abrir en cliente de correo</span>
                      </WMButton>

                      <WMButton variant="secondary" onClick={handleResetForm}>
                        <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Enviar otro mensaje</span>
                      </WMButton>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {hasSubmitError && (
                      <WMStatusBanner
                        variant="error"
                        title="Revisa los campos del formulario"
                        message="Corrige los errores señalados antes de preparar el envío."
                      />
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <WMField
                        id="contact-name"
                        name="name"
                        label="Nombre"
                        type="text"
                        autoComplete="name"
                        placeholder="Tu nombre o empresa"
                        required
                        disabled={isSubmitting}
                        value={values.name}
                        onChange={handleFieldChange('name')}
                        error={errors.name}
                      />

                      <WMField
                        id="contact-email"
                        name="email"
                        label="Correo electrónico"
                        type="email"
                        autoComplete="email"
                        placeholder="nombre@empresa.com"
                        required
                        disabled={isSubmitting}
                        value={values.email}
                        onChange={handleFieldChange('email')}
                        error={errors.email}
                      />
                    </div>

                    <WMField
                      as="textarea"
                      id="contact-message"
                      name="message"
                      label="Mensaje"
                      placeholder="Cuéntame sobre el proyecto, stack o vacante..."
                      hint="Mínimo 10 caracteres."
                      required
                      disabled={isSubmitting}
                      value={values.message}
                      onChange={handleFieldChange('message')}
                      error={errors.message}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <p className="font-mono text-xs text-ink-muted">
                        Sin trackers · Respuesta directa por email
                      </p>

                      <WMButton
                        type="submit"
                        variant="primary"
                        size="lg"
                        isLoading={isSubmitting}
                        loadingLabel="Preparando mensaje..."
                      >
                        <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Enviar mensaje</span>
                      </WMButton>
                    </div>
                  </form>
                )}
              </div>
            </WMCard>
          </InView>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
