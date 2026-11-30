import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/index';

/** Single
 * One section open at a time; `collapsible` lets the open one close again. */
export function Single() {
  return (
    <Accordion type="single" collapsible defaultValue="install" className="w-full max-w-md">
      <AccordionItem value="install">
        <AccordionTrigger>How do I install it?</AccordionTrigger>
        <AccordionContent>Run npm i @vulh/dsys, then import the theme CSS.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="icons">
        <AccordionTrigger>Which icons does it use?</AccordionTrigger>
        <AccordionContent>Font Awesome free-solid, through the Icon component.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="dark">
        <AccordionTrigger>Does it support dark mode?</AccordionTrigger>
        <AccordionContent>Yes. Add the dark class to the html element.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

/** Multiple
 * Several sections can stay open together. */
export function Multiple() {
  return (
    <Accordion type="multiple" defaultValue={['billing', 'team']} className="w-full max-w-md">
      <AccordionItem value="billing">
        <AccordionTrigger>Billing</AccordionTrigger>
        <AccordionContent>Invoices are sent on the first of each month.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="team">
        <AccordionTrigger>Team</AccordionTrigger>
        <AccordionContent>Invite up to 10 members on the Pro plan.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="security">
        <AccordionTrigger>Security</AccordionTrigger>
        <AccordionContent>Single sign-on is available on Enterprise.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

/** Disabled item
 * Disable a section that is not available yet. */
export function DisabledItem() {
  return (
    <Accordion type="single" collapsible className="w-full max-w-md">
      <AccordionItem value="general">
        <AccordionTrigger>General</AccordionTrigger>
        <AccordionContent>Name, language and time zone.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="beta" disabled>
        <AccordionTrigger>Beta features (coming soon)</AccordionTrigger>
        <AccordionContent>Not available yet.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
