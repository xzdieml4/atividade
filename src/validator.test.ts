import validarChamado from './validator';

describe('Suíte de Testes - Validador de Chamados (Service Desk)', () => {

    test('Deve validar com sucesso um chamado com título válido', () => {
        const resultado = validarChamado("Erro de conexão com o banco MySQL");

        expect(resultado).toBe(true);
    });

    test('Deve lançar erro se o título estiver vazio', () => {
        expect(() => {
            validarChamado("");
        }).toThrow("O título do chamado não pode ser vazio.");
    });

    test('Deve lançar erro se o título tiver apenas espaços', () => {
        expect(() => {
            validarChamado("   ");
        }).toThrow("O título do chamado não pode ser vazio.");
    });

    test('Deve lançar erro se o título possuir menos de 5 caracteres', () => {
        expect(() => {
            validarChamado("Erro");
        }).toThrow("O título do chamado deve possuir no mínimo 5 caracteres.");
    });

    test('Deve lançar erro se o título possuir mais de 100 caracteres', () => {
        const tituloMuitoGrande = "A".repeat(101);

        expect(() => {
            validarChamado(tituloMuitoGrande);
        }).toThrow("O título do chamado deve possuir no máximo 100 caracteres.");
    });

    test('Deve validar título com exatamente 5 caracteres', () => {
        const resultado = validarChamado("Teste");

        expect(resultado).toBe(true);
    });

    test('Deve validar título com exatamente 100 caracteres', () => {
        const titulo = "A".repeat(100);

        const resultado = validarChamado(titulo);

        expect(resultado).toBe(true);
    });
});
