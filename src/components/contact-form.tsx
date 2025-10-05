
"use client";

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { submitContactForm } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type ContactFormFields = z.infer<typeof contactFormSchema>;

const initialState = {
  message: "",
  errors: undefined,
  success: false,
  resetKey: Date.now().toString(),
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Send Message
    </Button>
  );
}

export function ContactForm() {
  const [state, formAction] = useActionState(submitContactForm, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const { register, formState: { errors: clientErrors }, reset } = useForm<ContactFormFields>({
    resolver: zodResolver(contactFormSchema),
    mode: 'onChange'
  });

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Success!',
        description: state.message,
      });
      formRef.current?.reset();
      reset();
    } else if (state.message && state.errors) {
       toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast, reset]);
  
  const allErrors = {
    ...clientErrors,
    ...state.errors
  };

  return (
    <form ref={formRef} action={formAction} className="space-y-4" key={state.resetKey}>
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" placeholder="Your Name" {...register('name')} />
        {allErrors.name && <p className="text-sm text-destructive">{allErrors.name[0]}</p>}
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="your@email.com" {...register('email')} />
        {allErrors.email && <p className="text-sm text-destructive">{allErrors.email[0]}</p>}
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" placeholder="Your message..." className="min-h-[120px]" {...register('message')} />
        {allErrors.message && <p className="text-sm text-destructive">{allErrors.message[0]}</p>}
      </div>
      <SubmitButton />
    </form>
  );
}
