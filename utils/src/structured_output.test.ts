import Ajv from 'ajv';
import {
  StructuredOutputDataType,
  StructuredOutputSchema,
  printSchema,
  schemaToObject,
} from './structured_output';

describe('Structured outputs', () => {
  it('builds strict schemas for nested objects, arrays, and string enums', () => {
    const itemSchema: StructuredOutputSchema = {
      type: StructuredOutputDataType.OBJECT,
      properties: [
        {
          name: 'choice',
          schema: {
            type: StructuredOutputDataType.ENUM,
            enumItems: ['yes', 'no'],
          },
        },
      ],
    };
    const schema: StructuredOutputSchema = {
      type: StructuredOutputDataType.OBJECT,
      properties: [
        {name: 'answer', schema: itemSchema},
        {
          name: 'answers',
          schema: {
            type: StructuredOutputDataType.ARRAY,
            arrayItems: itemSchema,
          },
        },
      ],
    };

    const strictSchema = schemaToObject(schema, {strict: true});
    expect(strictSchema).toMatchObject({additionalProperties: false});
    const validate = new Ajv().compile(strictSchema);
    const valid = {answer: {choice: 'yes'}, answers: [{choice: 'no'}]};

    expect(validate(valid)).toBe(true);
    expect(validate({...valid, extra: true})).toBe(false);
    expect(validate({...valid, answer: {choice: 'yes', extra: true}})).toBe(
      false,
    );
    expect(validate({...valid, answers: [{choice: 'no', extra: true}]})).toBe(
      false,
    );
    expect(validate({...valid, answers: [{choice: 'maybe'}]})).toBe(false);
    expect(validate({...valid, answer: {}})).toBe(false);
  });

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
});
