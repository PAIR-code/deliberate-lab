import {
  StructuredOutputDataType,
  printSchema,
  schemaToObject,
} from './structured_output';

describe('Structured outputs', () => {
  it('print schemas in expected format', () => {
    const structuredOutputSchema = {
      type: StructuredOutputDataType.OBJECT,
      properties: [
        {
          name: 'stringProperty',
          schema: {
            type: StructuredOutputDataType.STRING,
            description: 'A string-valued property',
          },
        },
        {
          name: 'intArrayProperty',
          schema: {
            type: StructuredOutputDataType.ARRAY,
            description: 'An array-valued property',
            arrayItems: {
              type: StructuredOutputDataType.INTEGER,
              description: 'An integer-valued property',
            },
          },
        },
        {
          name: 'enumProperty',
          schema: {
            type: StructuredOutputDataType.ENUM,
            description: 'An enum-valued property',
            enumItems: ['FOO', 'BAR', 'BAZ'],
          },
        },
      ],
    };

    const result = printSchema(structuredOutputSchema);
    const parsedResult = JSON.parse(result);
    const expectedResult = {
      type: 'object',
      properties: {
        stringProperty: {
          description: 'A string-valued property',
          type: 'string',
        },
        intArrayProperty: {
          description: 'An array-valued property',
          type: 'array',
          items: {
            description: 'An integer-valued property',
            type: 'integer',
          },
        },
        enumProperty: {
          description: 'An enum-valued property',
          type: 'enum',
          enum: ['FOO', 'BAR', 'BAZ'],
        },
      },
      required: ['stringProperty', 'intArrayProperty', 'enumProperty'],
    };
    expect(parsedResult).toEqual(expectedResult);
  });

  it('generates strict-mode JSON Schema when strict is true', () => {
    const structuredOutputSchema = {
      type: StructuredOutputDataType.OBJECT,
      properties: [
        {
          name: 'sentiment',
          schema: {
            type: StructuredOutputDataType.ENUM,
            description: 'Overall sentiment',
            enumItems: ['positive', 'neutral', 'negative'],
          },
        },
        {
          name: 'nested',
          schema: {
            type: StructuredOutputDataType.OBJECT,
            properties: [
              {
                name: 'summary',
                schema: {
                  type: StructuredOutputDataType.STRING,
                },
              },
            ],
          },
        },
        {
          name: 'items',
          schema: {
            type: StructuredOutputDataType.ARRAY,
            arrayItems: {
              type: StructuredOutputDataType.OBJECT,
              properties: [
                {
                  name: 'label',
                  schema: {
                    type: StructuredOutputDataType.ENUM,
                    enumItems: ['A', 'B'],
                  },
                },
              ],
            },
          },
        },
      ],
    };

    const strictResult = JSON.parse(
      JSON.stringify(schemaToObject(structuredOutputSchema, {strict: true})),
    );
    expect(strictResult).toEqual({
      type: 'object',
      additionalProperties: false,
      properties: {
        sentiment: {
          description: 'Overall sentiment',
          type: 'string',
          enum: ['positive', 'neutral', 'negative'],
        },
        nested: {
          type: 'object',
          additionalProperties: false,
          properties: {
            summary: {
              type: 'string',
            },
          },
          required: ['summary'],
        },
        items: {
          type: 'array',
          items: {
            type: 'object',
            additionalProperties: false,
            properties: {
              label: {
                type: 'string',
                enum: ['A', 'B'],
              },
            },
            required: ['label'],
          },
        },
      },
      required: ['sentiment', 'nested', 'items'],
    });
  });
});
