import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { Mail } from 'lucide-react';
import { Input, Textarea, Button } from '@/components/ui';

const contactSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  message: z.string().min(1),
});

type ContactForm = z.infer<typeof contactSchema>;

const ContactPage: React.FC = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState<ContactForm>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactForm, string>>>({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof ContactForm, string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof ContactForm;
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result.data),
      });
      if (!response.ok) throw new Error();
      toast.success(t('contact.sent'));
      setForm({ name: '', email: '', message: '' });
    } catch {
      toast.error(t('contact.error'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-surface py-14 sm:py-16">
      <div className="mx-auto max-w-lg px-4 sm:px-6">
        <div className="rounded-lg border border-charcoal-200 bg-surface-raised p-6 shadow-card sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded border border-primary-100 bg-primary-50 text-primary">
              <Mail className="h-5 w-5" />
            </div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-charcoal-800 sm:text-3xl">
              {t('contact.title')}
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <Input
              id="name"
              name="name"
              type="text"
              label={t('contact.name')}
              value={form.name}
              onChange={handleChange}
              error={errors.name}
            />

            <Input
              id="email"
              name="email"
              type="email"
              label={t('contact.email')}
              value={form.email}
              onChange={handleChange}
              error={errors.email}
            />

            <Textarea
              id="message"
              name="message"
              rows={5}
              label={t('contact.message')}
              value={form.message}
              onChange={handleChange}
              error={errors.message}
            />

            <Button type="submit" fullWidth loading={submitting}>
              {t('contact.send')}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
