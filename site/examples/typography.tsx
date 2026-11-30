import { Heading, Text } from '@/index';

/** Heading levels
 * `level` picks the element (`h1`–`h6`) and a matching default size. */
export function Levels() {
  return (
    <div className="w-full space-y-2">
      <Heading level={1}>Documents</Heading>
      <Heading level={2}>Waiting for signature</Heading>
      <Heading level={3}>Contract.pdf</Heading>
      <Heading level={4}>Signers</Heading>
    </div>
  );
}

/** Size independent of level
 * Keep the document outline correct while changing the look. */
export function SizeVsLevel() {
  return (
    <div className="w-full space-y-2">
      <Heading level={2} size="sm">
        A level-2 heading that looks small
      </Heading>
      <Heading level={3} size="2xl">
        A level-3 heading that looks large
      </Heading>
    </div>
  );
}

/** Text variants
 * `variant` for tone, `size` and `weight` for scale; `asChild` for inline elements. */
export function TextVariants() {
  return (
    <div className="w-full space-y-1.5">
      <Text>Default body text for paragraphs.</Text>
      <Text variant="muted" size="xs">
        Muted, extra small: captions and hints.
      </Text>
      <Text variant="success" weight="medium">
        Signed by Vu Le, KoPhaiVu and Gia Bao.
      </Text>
      <Text variant="destructive" weight="semibold">
        Pepe declined to sign.
      </Text>
      <Text>
        Inline:{' '}
        <Text variant="primary" weight="medium" asChild>
          <span>3 of 4 signed</span>
        </Text>
      </Text>
    </div>
  );
}
