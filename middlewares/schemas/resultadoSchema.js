const resultadoSchema = {
    type: 'object',
    properties: {
        respostas: {
            type: 'object',
            patternProperties: {
                '^q[0-9]+$': { type: 'integer', minimum: 1 }
            },
            additionalProperties: false
        },
        tempo_conclusao: { type: 'number', minimum: 0 }
    },
    required: ['respostas', 'tempo_conclusao'],
    additionalProperties: false
};

module.exports = { resultadoSchema };