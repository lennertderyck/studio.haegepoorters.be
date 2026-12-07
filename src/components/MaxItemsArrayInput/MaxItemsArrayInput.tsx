import type { ArrayActionName, ArrayOfObjectsInputProps } from 'sanity'

// Every action that would add a row to the array.
const ADD_ACTIONS: ArrayActionName[] = ['add', 'addBefore', 'addAfter', 'duplicate']

/**
 * Array input that disables adding items once the array holds `max` items.
 * Removing an item re-enables adding.
 */
export const createMaxItemsArrayInput = (max: number) =>
  function MaxItemsArrayInput(props: ArrayOfObjectsInputProps) {
    if ((props.value?.length ?? 0) < max) return props.renderDefault(props)

    const existing = props.schemaType.options?.disableActions ?? []

    return props.renderDefault({
      ...props,
      schemaType: {
        ...props.schemaType,
        options: {
          ...props.schemaType.options,
          disableActions: Array.from(new Set([...existing, ...ADD_ACTIONS])),
        },
      },
    })
  }
