import { IonContent, IonHeader, IonPage, IonToolbar } from '@ionic/react';
import { useState } from 'react';

import { areas, calcular, calcular_dois } from '../script.js';
import type { AreaId, ResultadoCalculo, ResultadoConversao } from '../script.js';
import './Faltometro.css';

const Faltometro: React.FC = () => {
  const [area, setArea] = useState('');
  const [horas, setHoras] = useState('');
  const [minutos, setMinutos] = useState('');
  const [resultado, setResultado] = useState<ResultadoCalculo>({ texto: '', erro: false });
  const [aulas, setAulas] = useState<Partial<Record<AreaId, string>>>({});
  const [conversao, setConversao] = useState<ResultadoConversao>({ resultados: {}, erro: '' });

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <div className="header">
            <img src="/favicon.png" alt="Logo Faltômetro" width={50} height={50} />
            <h1>Faltômetro online</h1>
          </div>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="content">
        <main>

          <h1>Quantas aulas posso faltar?</h1>
          <p id="escolha_area" className="texto_escolha">
            Escolha qual área você quer saber sobre:
          </p>
          <div className="input_materias" role="radiogroup" aria-labelledby="escolha_area">
            {areas.map((item) => (
              <label key={item.id} htmlFor={`input_${item.id}`}>
                <input
                  type="radio"
                  name="area"
                  value={item.id}
                  id={`input_${item.id}`}
                  checked={area === item.id}
                  onChange={(event) => setArea(event.target.value)}
                />{' '}
                {item.nome}
              </label>
            ))}
          </div>

          <p className="texto_escolha">Agora digite quantas horas você tem de falta nessa área:</p>
          <div className="horas">
            <input
              id="input_porcentagem"
              type="number"
              aria-label="Horas de falta"
              placeholder="horas"
              min="0"
              step="1"
              value={horas}
              onChange={(event) => setHoras(event.target.value)}
            />
            <input
              id="input_porcentagem2"
              type="number"
              aria-label="Minutos de falta"
              placeholder="minutos"
              min="0"
              max="59"
              step="1"
              value={minutos}
              onChange={(event) => setMinutos(event.target.value)}
            />
          </div>
          <button type="button" id="botao_calcular" onClick={() => setResultado(calcular(area, horas, minutos))}>
            Calcular
          </button>
          <p id="texto_resultado" aria-live="polite" style={{ color: resultado.erro ? 'red' : '#125189' }}>
            {resultado.texto}
          </p>

          <hr />
          <h1>Posso faltar amanhã?</h1>
          <p className="texto_escolha">Quais aulas você vai ter?</p>
          {areas.map((item) => (
            <div className="input_materias2" key={item.id}>
              <label htmlFor={`input_${item.id}2`}>{item.nome}</label>
              <input
                type="number"
                name="area2"
                id={`input_${item.id}2`}
                min="0"
                max="6"
                step="1"
                value={aulas[item.id] ?? ''}
                onChange={(event) => setAulas({ ...aulas, [item.id]: event.target.value })}
              />
            </div>
          ))}
          <button type="button" id="botao_calcular2" onClick={() => setConversao(calcular_dois(aulas))}>
            Calcular
          </button>
          <div aria-live="polite">
            {conversao.erro && <p className="erro_conversao">{conversao.erro}</p>}
            {areas.map((item) => (
              <div id={item.resultadoId} className="resultados2" key={item.id}>
                {conversao.resultados[item.id] ?? ''}
              </div>
            ))}
          </div>
        </main>
      </IonContent>
    </IonPage>
  );
};

export default Faltometro;
