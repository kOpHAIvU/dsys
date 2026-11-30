import { useForm } from 'react-hook-form';

import {
  Button,
  Checkbox,
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  toast,
} from '@/index';

/** Validation
 * Rules from react-hook-form; errors show under the field and set `aria-invalid`. */
export function Validation() {
  const form = useForm<{ email: string; name: string }>({ defaultValues: { email: '', name: '' } });
  return (
    <Form {...form}>
      <form
        className="grid w-full max-w-sm gap-4"
        onSubmit={form.handleSubmit((values) => toast.success(`Invited ${values.email}`))}
      >
        <FormField
          control={form.control}
          name="name"
          rules={{ required: 'Name is required' }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Gia Bao" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          rules={{
            required: 'Email is required',
            pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
          }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="giabao@company.com" {...field} />
              </FormControl>
              <FormDescription>We send the invite here.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Send invite</Button>
      </form>
    </Form>
  );
}

/** Select and checkbox
 * Controlled components bind through `value` / `onValueChange`. */
export function Controls() {
  const form = useForm<{ role: string; notify: boolean }>({ defaultValues: { role: '', notify: true } });
  return (
    <Form {...form}>
      <form
        className="grid w-full max-w-sm gap-4"
        onSubmit={form.handleSubmit((values) => toast(JSON.stringify(values)))}
      >
        <FormField
          control={form.control}
          name="role"
          rules={{ required: 'Pick a role' }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Role</FormLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="signer">Signer</SelectItem>
                  <SelectItem value="viewer">Viewer</SelectItem>
                  <SelectItem value="approver">Approver</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="notify"
          render={({ field }) => (
            <FormItem className="flex items-center gap-2">
              <FormControl>
                <Checkbox checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
              <FormLabel className="font-normal">Notify by email</FormLabel>
            </FormItem>
          )}
        />
        <Button type="submit">Save</Button>
      </form>
    </Form>
  );
}

/** Server error
 * `setError` shows errors from your API on the right field. */
export function ServerError() {
  const form = useForm<{ code: string }>({ defaultValues: { code: '' } });
  return (
    <Form {...form}>
      <form
        className="grid w-full max-w-sm gap-4"
        onSubmit={form.handleSubmit(() => form.setError('code', { message: 'This coupon has expired.' }))}
      >
        <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Coupon</FormLabel>
              <FormControl>
                <Input placeholder="SPRING26" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" variant="outline">
          Apply
        </Button>
      </form>
    </Form>
  );
}
