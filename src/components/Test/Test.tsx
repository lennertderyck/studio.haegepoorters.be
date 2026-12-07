// UnusedOptionInput.tsx
import { useEffect } from 'react';
import { set, StringInputProps, useFormValue } from 'sanity';

type ListOption = string | { title?: string; value?: string }

const optionValue = (o: ListOption | undefined) => (typeof o === 'string' ? o : o?.value)

function useUnusedOptions(props: StringInputProps) {
  // path: [...arrayPath, {_key}, fieldName]
  const arrayPath = props.path.slice(0, -2)
  const fieldName = props.path[props.path.length - 1] as string
  const items = (useFormValue(arrayPath) ?? []) as Record<string, any>[]

  const taken = items.map((item) => item?.[fieldName]).filter((v) => v && v !== props.value)

  return ((props.schemaType.options?.list ?? []) as ListOption[]).filter(
    (o) => !taken.includes(optionValue(o)),
  )
}

function renderWithList(props: StringInputProps, list: ListOption[]) {
  return props.renderDefault({
    ...props,
    schemaType: {
      ...props.schemaType,
      options: {...props.schemaType.options, list} as typeof props.schemaType.options,
    },
  })
}

export function UnusedOptionInput(props: StringInputProps) {
  const list = useUnusedOptions(props)
  return renderWithList(props, list)
}

/** Like UnusedOptionInput, but an empty value is filled with the first unused option. */
export function UnusedOptionInputWithDefault(props: StringInputProps) {
  const list = useUnusedOptions(props)
  const firstValue = optionValue(list[0])
  const { value, readOnly, onChange } = props

  useEffect(() => {
    if (!value && firstValue && !readOnly) onChange(set(firstValue))
  }, [value, firstValue, readOnly, onChange])

  return renderWithList(props, list)
}
