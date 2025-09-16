import PropTypes from "prop-types";
import styled from "styled-components";

const Card = styled.article`
  width: 320px;
  background: #ffffff;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  display: grid;
  gap: 12px;
`;

const Titulo = styled.h2`
  font-size: 1.1rem;
  line-height: 1.3;
  margin: 0;
  color: #222;
`;

const Preco = styled.p`
  margin: 0;
  font-weight: 600;
  font-size: 1.25rem;
  color: #0f5132; /* tom escuro que harmoniza com verde de sucesso */
`;

const Botao = styled.button`
  appearance: none;
  border: none;
  border-radius: 12px;
  padding: 12px 16px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 120ms ease, box-shadow 120ms ease, opacity 120ms ease;

  /* Estilo dinâmico: muda a cor conforme a prop $adicionado */
  background: ${({ $adicionado }) => ($adicionado ? "#198754" : "#6c757d")};
  color: #fff;

  /* Acessibilidade e feedback */
  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);
  }

  &:active {
    transform: translateY(0);
    box-shadow: none;
  }

  &:focus-visible {
    outline: 3px solid rgba(25, 135, 84, 0.35);
    outline-offset: 2px;
  }
`;

export default function CardProduto({ nome, preco, adicionado, onAdicionar }) {
 
  const precoFormatado = `R$ ${preco.toFixed(2).replace(".", ",")}`;

  return (
    <Card aria-label={`Produto: ${nome}`}>
      <Titulo>{nome}</Titulo>
      <Preco>{precoFormatado}</Preco>

      <Botao
        type="button"
        $adicionado={adicionado}
        onClick={onAdicionar}
        aria-pressed={adicionado}
        aria-label={adicionado ? "Remover do carrinho" : "Adicionar ao carrinho"}
        title={adicionado ? "Remover do carrinho" : "Adicionar ao carrinho"}
      >
        {adicionado ? "Remover do carrinho" : "Adicionar ao carrinho"}
      </Botao>
    </Card>
  );
}

CardProduto.propTypes = {
  nome: PropTypes.string.isRequired,
  preco: PropTypes.number.isRequired,
  adicionado: PropTypes.bool,
  onAdicionar: PropTypes.func,
};

CardProduto.defaultProps = {
  adicionado: false,
  onAdicionar: () => {},
};
