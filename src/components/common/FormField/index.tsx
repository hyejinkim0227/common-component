import { useId, type ReactNode } from 'react';
import styled from 'styled-components';

export interface FormFieldControlProps {
  id: string;
  'aria-labelledby': string;
  'aria-describedby'?: string;
  'aria-required'?: true;
  'aria-invalid'?: true;
}

interface FormFieldProps {
  id?: string;
  label: string;
  labelAs?: 'label' | 'span';
  required?: boolean;
  helpText?: string;
  errorMessage?: string;
  children: (controlProps: FormFieldControlProps) => ReactNode;
}

export default function FormField({
  id,
  label,
  labelAs = 'label',
  required,
  helpText,
  errorMessage,
  children,
}: FormFieldProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const labelId = `${controlId}-label`;
  const helpId = helpText ? `${controlId}-help` : undefined;
  const errorId = errorMessage ? `${controlId}-error` : undefined;
  const description = [errorId, helpId].filter(Boolean).join(' ');

  return (
    <Field>
      <Label
        as={labelAs}
        id={labelId}
        htmlFor={labelAs === 'label' ? controlId : undefined}
      >
        {label}
        {required && <RequiredMark aria-hidden='true'> *</RequiredMark>}
      </Label>
      {children({
        id: controlId,
        'aria-labelledby': labelId,
        'aria-describedby': description || undefined,
        'aria-required': required || undefined,
        'aria-invalid': errorMessage ? true : undefined,
      })}
      {errorId && (
        <ErrorMessage id={errorId} role='alert'>
          {errorMessage}
        </ErrorMessage>
      )}
      {helpId && <Message id={helpId}>{helpText}</Message>}
    </Field>
  );
}

const Field = styled.div`
  display: grid;
  gap: 6px;
  min-width: 0;
  color: var(--color-font);
`;

const Label = styled.label`
  font-weight: 600;
`;

const RequiredMark = styled.span`
  color: var(--color-primary);
`;

const Message = styled.p`
  margin: 0;
  font-size: var(--font-size);
  line-height: 1.5;
`;

const ErrorMessage = styled(Message)`
  color: var(--color-font);
  font-weight: 600;
`;
