import { defineArrayMember, defineField, defineType } from "sanity";
import { RenderIcon } from "../src/components/Icon/Icon.utils";
import { createMaxItemsArrayInput } from "../src/components/MaxItemsArrayInput/MaxItemsArrayInput";
import { UnusedOptionInputWithDefault } from "../src/components/Test/Test";

const ENVIRONMENTS = [{ id: "website", label: "Website", environment:'haegepoorters.be' }]
const DEFAULT_ENVIRONMENT = ENVIRONMENTS[0].id;

const MODES = ["popup", "banner"];
const DEFAULT_MODE = MODES[1];

export const noticeType = defineType({
  name: "notice",
  title: "Meldingen",
  type: "document",
  description: "Beheer meldingen die aan gebruikers worden getoond.",
  icon: RenderIcon('notification-3-line'),
  fieldsets: [
    {
      name: "visibility",
      title: "Zichtbaarheid",
      options: { columns: 2, collapsible: false },
      description: "Bepaal wanneer deze melding zichtbaar is. Laat een veld leeg om geen beperking in te stellen.",
    },
  ],
  fields: [
    defineField({
      name: "environments",
      title: "Omgevingen",
      type: "array",
      description: "Selecteer de omgevingen waarin deze melding zichtbaar moet zijn.",
      validation: Rule => Rule.min(1).max(ENVIRONMENTS.length),
      components: { input: createMaxItemsArrayInput(ENVIRONMENTS.length) },
      of: [
        defineArrayMember({
          name: "environmentItem",
          title: "Omgeving",
          type: "object",
          fields: [
            defineField({
              name: "environment",
              title: "Omgeving",
              type: "string",
              options: {
                list: ENVIRONMENTS.map(env => ({ title: `${env.label} (${env.environment})`, value: env.environment }))
              },
              components: { input: UnusedOptionInputWithDefault },
              validation: Rule => Rule.required(),
            }),
          ],
          preview: {
            select: { value: "environment" },
            prepare: ({ value }) => ({
              title: ENVIRONMENTS.find(env => env.environment === value)?.label ?? value,
              subtitle: value,
            }),
          },
        }),
      ],
      initialValue: [
        { _type: "environmentItem", _key: DEFAULT_ENVIRONMENT, environment: ENVIRONMENTS[0].environment }
      ],
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string"
    }),
      defineField({
      name: "description",
      title: "Korte beschrijving",
      type: "text",
      rows: 2
    }),
    defineField({
      name: "actions",
      title: "Acties",
      type: "array",
      description: "Voeg maximaal twee acties toe die de gebruiker kan uitvoeren. Acties kunnen links bevatten met een label en een URL.",
      validation: Rule => Rule.max(2),
      of: [
        defineArrayMember({
          name: "link",
          title: "Link",
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              description: "De tekst die op de link wordt weergegeven",
              type: "string"
            }),
              defineField({
              name: "url",
              title: "URL",
              description: "De URL waar de link naartoe verwijst",
              type: "string"
            })
          ]
        }),
      ]
    }),
    defineField({
      name: "dismissable",
      title: "Afsluitbaar",
      description: "Geeft aan of de melding door de gebruiker kan worden afgesloten",
      type: "boolean",
      initialValue: true
    }),
    defineField({ 
      name: "mode", 
      title: "Modus", 
      type: "string", 
      options: { list: MODES }, initialValue: DEFAULT_MODE 
    }),
    defineField({
      name: "atEarliest",
      title: "Ten vroegste",
      type: "datetime",
      fieldset: "visibility"
    }),
    defineField({
      name: "atLatest",
      title: "Ten laatste",
      type: "datetime",
      fieldset: "visibility"
    }),
    defineField({
      name: 'content',
      type: 'array',
      title: 'Content',
      of: [
        defineArrayMember({
          type: 'block'
        })
      ]
    }),
    
  ],
})