// Combinações por medicamento em uso e medicamento a adicionar (linha → coluna).
// As etapas e interações de cada célula da tabela do Psychiatrienet foram conferidas em 18/11/2026.
// Os textos em português mantêm as doses e os intervalos descritos nos roteiros.
const psychiatrienetCombinations = (() => {
  const usualIntroduction = ["Iniciar conforme a posologia e a titulação usuais para a indicação."];
  const monitorSedation = ["Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação."];

  return {
    'combining-aripiprazole-carbamazepine': {
      adjust: ["Ajustar a dose de aripiprazol conforme a resposta. A indução pela carbamazepina pode exigir dose maior para manter o controle dos sintomas psicóticos."],
      monitor: ["Ao adicionar ou retirar carbamazepina · Acompanhar resposta clínica e níveis plasmáticos de aripiprazol."],
      caution: ["A interação farmacocinética pode alterar os níveis plasmáticos e exigir ajuste de dose.","A carbamazepina pode reduzir a exposição ao aripiprazol por indução do CYP3A4 e da glicoproteína P."],
    },
    'combining-aripiprazole-gabapentin': {
      add: usualIntroduction,
      caution: monitorSedation,
    },
    'combining-aripiprazole-lamotrigine': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos."],
    },
    'combining-aripiprazole-lithium': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos.","O lítio associado a antipsicóticos pode aumentar o risco de sintomas extrapiramidais e neurotoxicidade."],
    },
    'combining-aripiprazole-olanzapine': {
      caution: ["Os efeitos anticolinérgicos podem se somar."],
      discouraged: true,
    },
    'combining-aripiprazole-quetiapine': {
      caution: ["Os efeitos anticolinérgicos podem se somar."],
      discouraged: true,
    },
    'combining-aripiprazole-risperidone': {
      caution: ["Os efeitos anticolinérgicos podem se somar."],
      discouraged: true,
    },
    'combining-aripiprazole-topiramate': {
      adjust: ["Reavaliar a dose de aripiprazol pela indução enzimática do topiramato."],
      add: usualIntroduction,
      monitor: ["Observar redução da sudorese e elevação da temperatura corporal, sobretudo em dias quentes."],
      caution: ["Observar efeitos adversos aditivos.","Ao associar topiramato a fármacos que predispõem à intolerância ao calor, como anticolinérgicos, vigiar redução da sudorese e hipertermia."],
    },
    'combining-aripiprazole-valproic-acid': {
      add: usualIntroduction,
      caution: ["Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação.","Vigiar especialmente em pessoas idosas ou debilitadas.","Antipsicóticos podem reduzir o limiar convulsivo. Considerar esse risco quando o valproato for usado como anticonvulsivante."],
    },
    'combining-aripiprazole-ziprasidone': {
      caution: ["Os efeitos anticolinérgicos podem se somar."],
      discouraged: true,
    },
    'combining-carbamazepine-aripiprazole': {
      add: ["Ajustar a dose de aripiprazol conforme a resposta. A indução pela carbamazepina pode exigir dose maior para manter o controle dos sintomas psicóticos."],
      monitor: ["Ao adicionar ou retirar carbamazepina · Acompanhar resposta clínica e níveis plasmáticos de aripiprazol."],
      caution: ["A interação farmacocinética pode alterar os níveis plasmáticos e exigir ajuste de dose.","A carbamazepina pode reduzir a exposição ao aripiprazol por indução do CYP3A4 e da glicoproteína P."],
    },
    'combining-carbamazepine-gabapentin': {
      add: usualIntroduction,
      caution: ["A fonte não prevê ajustes ou dosagens séricas adicionais pela interação entre carbamazepina e gabapentina.","Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação."],
    },
    'combining-carbamazepine-lamotrigine': {
      adjust: ["A fonte dispensa ajuste da carbamazepina ao introduzir a lamotrigina."],
      add: usualIntroduction,
      monitor: ["Escolher a titulação conforme o esquema de bula com indutores enzimáticos."],
      caution: ["Suspender carbamazepina de forma abrupta pode elevar os níveis de lamotrigina e aumentar o risco de reação cutânea grave.","A carbamazepina pode acelerar a metabolização da lamotrigina. A relevância clínica varia.","Há dados divergentes sobre aumento dos níveis de metabólitos da carbamazepina pela lamotrigina, com possível neurotoxicidade.","A fonte descreve menor interação farmacológica neste par do que na associação de lamotrigina com valproato."],
    },
    'combining-carbamazepine-lithium': {
      caution: ["A fonte discute benefício de lítio com carbamazepina na ciclagem rápida.","A fonte descreve a possibilidade de efeito aditivo.","A fonte discute a associação para prevenção de episódios no transtorno bipolar.","Pode ocorrer neurotoxicidade mesmo com níveis plasmáticos dentro da faixa habitual.","A fonte orienta evitar a associação em pessoas com doença concomitante do sistema nervoso central. Há relatos de neurotoxicidade e asterixis."],
      monitor: ["Vigiar sinais de neurotoxicidade, como asterixis, mesmo com níveis plasmáticos na faixa terapêutica."],
    },
    'combining-carbamazepine-olanzapine': {
      add: ["Iniciar conforme a posologia e a titulação usuais para a indicação.","Ajustar a olanzapina conforme resposta clínica ou nível sérico."],
      caution: ["A carbamazepina pode reduzir a concentração de olanzapina, inclusive abaixo da faixa terapêutica."],
    },
    'combining-carbamazepine-quetiapine': {
      add: ["Iniciar conforme a posologia e a titulação usuais para a indicação.","Ajustar a quetiapina conforme resposta clínica ou nível sérico."],
      caution: ["A carbamazepina pode reduzir a concentração de quetiapina, inclusive abaixo da faixa terapêutica."],
    },
    'combining-carbamazepine-risperidone': {
      add: ["Ajustar a dose de risperidona conforme a resposta. A indução pela carbamazepina pode exigir dose maior para manter o controle dos sintomas psicóticos."],
      monitor: ["Ao adicionar ou retirar carbamazepina · Acompanhar resposta clínica e níveis plasmáticos de risperidona."],
      caution: ["A carbamazepina pode reduzir a exposição à risperidona e ao seu metabólito ativo, 9-hidroxirrisperidona."],
    },
    'combining-carbamazepine-topiramate': {
      adjust: ["A fonte dispensa ajuste automático da carbamazepina ao adicionar topiramato."],
      add: usualIntroduction,
      monitor: ["Acompanhar resposta e tolerabilidade após a adição, a retirada ou a mudança de dose de um dos medicamentos.","Reavaliar a dose do medicamento mantido se houver retirada ou redução de um dos fármacos."],
      caution: ["A carbamazepina pode aumentar a depuração do topiramato."],
    },
    'combining-carbamazepine-valproic-acid': {
      monitor: ["Antes de adicionar · Dosar carbamazepina e seu metabólito epóxido.","Após 2 semanas · Repetir essas dosagens e ajustar conforme necessário."],
      caution: ["A fonte descreve a possibilidade de efeito aditivo.","O valproato pode elevar a carbamazepina livre e seu metabólito epóxido. Há risco de neurotoxicidade mesmo com níveis baixos de valproato.","A indução enzimática pela carbamazepina pode reduzir os níveis séricos dos fármacos e aumentar o risco de perda de resposta."],
    },
    'combining-carbamazepine-ziprasidone': {
      add: usualIntroduction,
      caution: ["A fonte descreve a possibilidade de efeito aditivo.","A indução do CYP3A4 pela carbamazepina pode reduzir modestamente os níveis de ziprasidona. A fonte considera improvável a necessidade de ajuste por essa interação."],
    },
    'combining-gabapentin-aripiprazole': {
      add: usualIntroduction,
      caution: monitorSedation,
    },
    'combining-gabapentin-carbamazepine': {
      add: usualIntroduction,
      caution: ["A fonte não prevê ajustes ou dosagens séricas adicionais pela interação entre carbamazepina e gabapentina.","Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação."],
    },
    'combining-gabapentin-lamotrigine': {
      add: usualIntroduction,
      caution: ["A fonte não relata interação farmacocinética para este par. Vigiar efeitos adversos aditivos."],
    },
    'combining-gabapentin-lithium': {
      add: usualIntroduction,
      caution: ["A fonte descreve baixo potencial de interação farmacocinética entre gabapentina e lítio.","Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação."],
    },
    'combining-gabapentin-olanzapine': {
      add: usualIntroduction,
      caution: ["A fonte não relata interação farmacocinética para este par. Vigiar efeitos adversos aditivos.","Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação."],
    },
    'combining-gabapentin-quetiapine': {
      add: usualIntroduction,
      caution: ["A fonte não relata interação farmacocinética para este par. Vigiar efeitos adversos aditivos.","Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação."],
    },
    'combining-gabapentin-risperidone': {
      add: usualIntroduction,
      caution: ["A fonte não relata interação farmacocinética para este par. Vigiar efeitos adversos aditivos.","Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação."],
    },
    'combining-gabapentin-topiramate': {
      add: usualIntroduction,
      caution: ["A fonte não relata interação farmacocinética para este par. Vigiar efeitos adversos aditivos."],
    },
    'combining-gabapentin-valproic-acid': {
      add: usualIntroduction,
      caution: ["A fonte não relata interação farmacocinética para este par. Vigiar efeitos adversos aditivos."],
    },
    'combining-gabapentin-ziprasidone': {
      add: usualIntroduction,
      caution: ["A fonte não relata interação farmacocinética para este par. Vigiar efeitos adversos aditivos.","Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação."],
    },
    'combining-lamotrigine-aripiprazole': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos."],
    },
    'combining-lamotrigine-carbamazepine': {
      add: ["Iniciar carbamazepina com 200 mg/dia, conforme o esquema descrito. Se necessário, titular conforme a concentração sérica."],
      monitor: ["Após 2 semanas · Reavaliar o efeito da lamotrigina e ajustar se necessário."],
      caution: ["Suspender carbamazepina de forma abrupta pode elevar os níveis de lamotrigina e aumentar o risco de reação cutânea grave.","A carbamazepina pode acelerar a metabolização da lamotrigina. A relevância clínica varia.","Há dados divergentes sobre aumento dos níveis de metabólitos da carbamazepina pela lamotrigina, com possível neurotoxicidade.","A fonte descreve menor interação farmacológica neste par do que na associação de lamotrigina com valproato."],
    },
    'combining-lamotrigine-gabapentin': {
      add: usualIntroduction,
      caution: ["A fonte não relata interação farmacocinética para este par. Vigiar efeitos adversos aditivos."],
    },
    'combining-lamotrigine-lithium': {
      add: usualIntroduction,
      caution: ["A fonte considera limitada a evidência para essa associação.","A fonte não descreve alteração significativa na farmacocinética do lítio pela lamotrigina.","Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação."],
    },
    'combining-lamotrigine-olanzapine': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose.","A olanzapina pode reduzir discretamente a concentração plasmática da lamotrigina."],
    },
    'combining-lamotrigine-quetiapine': {
      add: usualIntroduction,
    },
    'combining-lamotrigine-risperidone': {
      add: usualIntroduction,
      monitor: ["Ao adicionar ou retirar lamotrigina · Acompanhar resposta clínica e concentrações séricas de risperidona."],
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose.","Um relato de caso sugere aumento da concentração de risperidona em uso com lamotrigina."],
    },
    'combining-lamotrigine-topiramate': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose.","O topiramato não costuma alterar de forma importante os níveis de lamotrigina."],
    },
    'combining-lamotrigine-valproic-acid': {
      adjust: ["Na introdução do valproato · Reduzir a lamotrigina para 50% da dose habitual, conforme o esquema de referência."],
      add: ["Iniciar valproato em dose baixa e titular lentamente conforme a concentração sérica."],
      caution: ["O valproato inibe a glicuronidação da lamotrigina e pode elevar sua concentração de forma dependente da dose.","Titular a lamotrigina lentamente pelo risco de reações cutâneas."],
    },
    'combining-lamotrigine-ziprasidone': {
      add: usualIntroduction,
      caution: monitorSedation,
    },
    'combining-lithium-aripiprazole': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos.","O lítio associado a antipsicóticos pode aumentar o risco de sintomas extrapiramidais e neurotoxicidade."],
    },
    'combining-lithium-carbamazepine': {
      add: usualIntroduction,
      caution: ["A fonte descreve benefício da adição de carbamazepina mesmo com litemias mais baixas.","A fonte discute benefício de lítio com carbamazepina na ciclagem rápida.","A fonte descreve a possibilidade de efeito aditivo.","A fonte discute a associação para prevenção de episódios no transtorno bipolar.","Pode ocorrer neurotoxicidade mesmo com níveis plasmáticos dentro da faixa habitual.","A fonte orienta evitar a associação em pessoas com doença concomitante do sistema nervoso central. Há relatos de neurotoxicidade e asterixis."],
    },
    'combining-lithium-gabapentin': {
      add: usualIntroduction,
      caution: ["A fonte descreve baixo potencial de interação farmacocinética entre gabapentina e lítio.","Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação."],
    },
    'combining-lithium-lamotrigine': {
      add: usualIntroduction,
      caution: ["A fonte considera limitada a evidência para essa associação.","A fonte não descreve alteração significativa na farmacocinética do lítio pela lamotrigina.","Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação."],
    },
    'combining-lithium-olanzapine': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose.","O lítio associado a antipsicóticos pode aumentar o risco de sintomas extrapiramidais e neurotoxicidade."],
    },
    'combining-lithium-quetiapine': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose.","Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação."],
    },
    'combining-lithium-risperidone': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos.","O lítio associado a antipsicóticos pode aumentar o risco de sintomas extrapiramidais e neurotoxicidade."],
    },
    'combining-lithium-topiramate': {
      add: usualIntroduction,
      monitor: ["Após ajustar ou suspender topiramato · Monitorar resposta clínica e litemia."],
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose.","A fonte relata níveis tóxicos de lítio com doses altas de topiramato."],
    },
    'combining-lithium-valproic-acid': {
      add: usualIntroduction,
      caution: ["A fonte discute o uso combinado de lítio e valproato no transtorno bipolar.","A fonte cita a adição de valproato para mania resistente à monoterapia com lítio.","A fonte cita utilidade da adição de valproato em ciclagem rápida ou episódios mistos.","A fonte descreve a possibilidade de efeito aditivo.","O valproato não costuma alterar a farmacocinética do lítio.","Monitorar ganho de peso, sedação, sintomas gastrointestinais e tremor, que podem se somar."],
    },
    'combining-lithium-ziprasidone': {
      add: usualIntroduction,
      caution: ["O lítio associado a antipsicóticos pode aumentar o risco de sintomas extrapiramidais e neurotoxicidade."],
    },
    'combining-olanzapine-aripiprazole': {
      caution: ["Os efeitos anticolinérgicos podem se somar."],
      discouraged: true,
    },
    'combining-olanzapine-carbamazepine': {
      add: ["Considerar alternativa à carbamazepina. Se mantida a indicação, iniciar conforme a posologia e a titulação usuais para a indicação."],
      monitor: ["Após 2 semanas · Reavaliar o efeito clínico ou a concentração plasmática de olanzapina e ajustar a dose se necessário.","Em uso com carbamazepina, vigiar perda de efeito da olanzapina."],
      caution: ["A interação farmacocinética pode alterar os níveis plasmáticos e exigir ajuste de dose."],
    },
    'combining-olanzapine-gabapentin': {
      add: usualIntroduction,
      caution: ["A fonte não relata interação farmacocinética para este par. Vigiar efeitos adversos aditivos.","Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação."],
    },
    'combining-olanzapine-lamotrigine': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose.","A olanzapina pode reduzir discretamente a concentração plasmática da lamotrigina."],
    },
    'combining-olanzapine-lithium': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose.","O lítio associado a antipsicóticos pode aumentar o risco de sintomas extrapiramidais e neurotoxicidade."],
    },
    'combining-olanzapine-quetiapine': {
      caution: ["Os efeitos anticolinérgicos podem se somar."],
      discouraged: true,
    },
    'combining-olanzapine-risperidone': {
      caution: ["Os efeitos anticolinérgicos podem se somar."],
      discouraged: true,
    },
    'combining-olanzapine-topiramate': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose.","Ao associar topiramato a fármacos que predispõem à intolerância ao calor, como anticolinérgicos, vigiar redução da sudorese e hipertermia."],
    },
    'combining-olanzapine-valproic-acid': {
      add: usualIntroduction,
      monitor: ["A cada 3 a 4 meses no primeiro ano · Avaliar a função hepática, conforme a orientação da fonte."],
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose.","A associação de olanzapina com valproato pode aumentar o risco de hepatotoxicidade."],
    },
    'combining-olanzapine-ziprasidone': {
      caution: ["Os efeitos anticolinérgicos podem se somar."],
      discouraged: true,
    },
    'combining-quetiapine-aripiprazole': {
      caution: ["Os efeitos anticolinérgicos podem se somar."],
      discouraged: true,
    },
    'combining-quetiapine-carbamazepine': {
      add: usualIntroduction,
      monitor: ["Acompanhar de perto a resposta à quetiapina. Reavaliar a necessidade de ajuste de dose."],
      caution: ["A interação farmacocinética pode alterar os níveis plasmáticos e exigir ajuste de dose.","A carbamazepina pode reduzir a concentração de quetiapina, inclusive abaixo da faixa terapêutica."],
    },
    'combining-quetiapine-gabapentin': {
      add: usualIntroduction,
      caution: ["A fonte não relata interação farmacocinética para este par. Vigiar efeitos adversos aditivos.","Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação."],
    },
    'combining-quetiapine-lamotrigine': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose."],
    },
    'combining-quetiapine-lithium': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose.","Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação."],
    },
    'combining-quetiapine-olanzapine': {
      caution: ["Os efeitos anticolinérgicos podem se somar."],
      discouraged: true,
    },
    'combining-quetiapine-risperidone': {
      caution: ["O risco de prolongamento do QT pode aumentar ao associar quetiapina a outro medicamento que prolongue o QT."],
      discouraged: true,
    },
    'combining-quetiapine-topiramate': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose.","Ao associar topiramato a fármacos que predispõem à intolerância ao calor, como anticolinérgicos, vigiar redução da sudorese e hipertermia."],
    },
    'combining-quetiapine-valproic-acid': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose.","Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação."],
    },
    'combining-quetiapine-ziprasidone': {
      caution: ["O risco de prolongamento do QT pode aumentar ao associar quetiapina a outro medicamento que prolongue o QT."],
      discouraged: true,
    },
    'combining-risperidone-aripiprazole': {
      caution: ["Os efeitos anticolinérgicos podem se somar."],
      discouraged: true,
    },
    'combining-risperidone-carbamazepine': {
      adjust: ["Ajustar a dose de risperidona conforme a resposta. A indução pela carbamazepina pode exigir dose maior para manter o controle dos sintomas psicóticos."],
      monitor: ["Ao adicionar ou retirar carbamazepina · Acompanhar resposta clínica e níveis plasmáticos de risperidona."],
      caution: ["A interação farmacocinética pode alterar os níveis plasmáticos e exigir ajuste de dose.","A carbamazepina pode reduzir a exposição à risperidona e ao seu metabólito ativo, 9-hidroxirrisperidona."],
    },
    'combining-risperidone-gabapentin': {
      add: usualIntroduction,
      caution: ["A fonte não relata interação farmacocinética para este par. Vigiar efeitos adversos aditivos.","Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação."],
    },
    'combining-risperidone-lamotrigine': {
      add: usualIntroduction,
      monitor: ["Ao adicionar ou retirar lamotrigina · Acompanhar resposta clínica e concentrações séricas de risperidona."],
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose.","Um relato de caso sugere aumento da concentração de risperidona em uso com lamotrigina."],
    },
    'combining-risperidone-lithium': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos.","O lítio associado a antipsicóticos pode aumentar o risco de sintomas extrapiramidais e neurotoxicidade."],
    },
    'combining-risperidone-olanzapine': {
      caution: ["Os efeitos anticolinérgicos podem se somar."],
      discouraged: true,
    },
    'combining-risperidone-quetiapine': {
      caution: ["O risco de prolongamento do QT pode aumentar ao associar quetiapina a outro medicamento que prolongue o QT."],
      discouraged: true,
    },
    'combining-risperidone-topiramate': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose.","Ao associar topiramato a fármacos que predispõem à intolerância ao calor, como anticolinérgicos, vigiar redução da sudorese e hipertermia."],
    },
    'combining-risperidone-valproic-acid': {
      add: usualIntroduction,
      caution: ["A risperidona pode alterar as concentrações de valproato. Os dados citados pela fonte são divergentes.","Há relatos de edema generalizado relacionado à dose.","Antipsicóticos podem reduzir o limiar convulsivo. Considerar esse risco quando o valproato for usado como anticonvulsivante."],
    },
    'combining-risperidone-ziprasidone': {
      caution: ["A fonte contraindica associar ziprasidona a outro medicamento que prolongue o QT."],
      discouraged: true,
    },
    'combining-topiramate-aripiprazole': {
      add: ["Iniciar conforme a posologia e a titulação usuais para a indicação.","Reavaliar a dose de aripiprazol pela indução enzimática do topiramato."],
      monitor: ["Observar redução da sudorese e elevação da temperatura corporal, sobretudo em dias quentes."],
      caution: ["Observar efeitos adversos aditivos.","Ao associar topiramato a fármacos que predispõem à intolerância ao calor, como anticolinérgicos, vigiar redução da sudorese e hipertermia."],
    },
    'combining-topiramate-carbamazepine': {
      monitor: ["Acompanhar resposta e tolerabilidade após a adição, a retirada ou a mudança de dose de um dos medicamentos.","Reavaliar a dose do medicamento mantido se houver retirada ou redução de um dos fármacos."],
      caution: ["A carbamazepina pode aumentar a depuração do topiramato."],
    },
    'combining-topiramate-gabapentin': {
      add: usualIntroduction,
      caution: ["A fonte não relata interação farmacocinética para este par. Vigiar efeitos adversos aditivos."],
    },
    'combining-topiramate-lamotrigine': {
      add: usualIntroduction,
      caution: ["A interação farmacocinética pode alterar os níveis plasmáticos e exigir ajuste de dose.","O topiramato não costuma alterar de forma importante os níveis de lamotrigina."],
    },
    'combining-topiramate-lithium': {
      add: usualIntroduction,
      monitor: ["Após ajustar ou suspender topiramato · Monitorar resposta clínica e litemia."],
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose.","A fonte relata níveis tóxicos de lítio com doses altas de topiramato."],
    },
    'combining-topiramate-olanzapine': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose.","Ao associar topiramato a fármacos que predispõem à intolerância ao calor, como anticolinérgicos, vigiar redução da sudorese e hipertermia."],
    },
    'combining-topiramate-quetiapine': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose.","Ao associar topiramato a fármacos que predispõem à intolerância ao calor, como anticolinérgicos, vigiar redução da sudorese e hipertermia."],
    },
    'combining-topiramate-risperidone': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose.","Ao associar topiramato a fármacos que predispõem à intolerância ao calor, como anticolinérgicos, vigiar redução da sudorese e hipertermia."],
    },
    'combining-topiramate-valproic-acid': {
      add: usualIntroduction,
      monitor: ["Acompanhar resposta e tolerabilidade após a adição, a retirada ou a mudança de dose de um dos medicamentos.","Reavaliar as doses se houver suspeita de interação."],
      caution: ["A interação farmacocinética pode alterar os níveis plasmáticos e exigir ajuste de dose.","O valproato pode aumentar os níveis de topiramato em cerca de 15%. Considerar isso ao retirar o valproato."],
    },
    'combining-topiramate-ziprasidone': {
      add: usualIntroduction,
      caution: ["Reavaliar a dose dos medicamentos conforme resposta e tolerabilidade.","Observar efeitos adversos aditivos.","Ao associar topiramato a fármacos que predispõem à intolerância ao calor, como anticolinérgicos, vigiar redução da sudorese e hipertermia."],
    },
    'combining-valproic-acid-aripiprazole': {
      add: usualIntroduction,
      caution: ["Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação.","Vigiar especialmente em pessoas idosas ou debilitadas.","Antipsicóticos podem reduzir o limiar convulsivo. Considerar esse risco quando o valproato for usado como anticonvulsivante."],
    },
    'combining-valproic-acid-carbamazepine': {
      add: usualIntroduction,
      monitor: ["Antes de adicionar · Dosar o valproato sérico.","Após 2 semanas · Dosar valproato, carbamazepina e carbamazepina-epóxido. Ajustar a dose se necessário."],
      caution: ["A fonte descreve a possibilidade de efeito aditivo.","O valproato pode elevar a concentração da carbamazepina-epóxido.","O valproato pode elevar a carbamazepina livre e seu metabólito epóxido. Há risco de neurotoxicidade mesmo com níveis baixos de valproato.","A indução enzimática pela carbamazepina pode reduzir os níveis séricos dos fármacos e aumentar o risco de perda de resposta."],
    },
    'combining-valproic-acid-gabapentin': {
      add: usualIntroduction,
    },
    'combining-valproic-acid-lamotrigine': {
      add: ["Iniciar lamotrigina em dose baixa e titular muito lentamente pelo risco de reações cutâneas."],
      monitor: ["Após 1 semana · Dosar valproato e ajustar a dose se necessário."],
      caution: ["Em geral, a lamotrigina não altera de forma importante a concentração de valproato. A fonte recomenda monitorização.","O valproato aumenta a exposição à lamotrigina e o risco de rash. Vigiar também ataxia, tremor, sedação e fadiga.","A adição de lamotrigina pode reduzir a concentração de valproato em alguns casos."],
    },
    'combining-valproic-acid-lithium': {
      add: usualIntroduction,
      caution: ["A fonte discute o uso combinado de lítio e valproato no transtorno bipolar.","A fonte indica considerar a adição de lítio na mania aguda com resposta parcial insuficiente ao valproato.","A fonte descreve a possibilidade de efeito aditivo.","O valproato não costuma alterar a farmacocinética do lítio.","Monitorar ganho de peso, sedação, sintomas gastrointestinais e tremor, que podem se somar."],
    },
    'combining-valproic-acid-olanzapine': {
      add: usualIntroduction,
      monitor: ["A cada 3 a 4 meses no primeiro ano · Avaliar a função hepática, conforme a orientação da fonte."],
      caution: ["A associação de olanzapina com valproato pode aumentar o risco de hepatotoxicidade."],
    },
    'combining-valproic-acid-quetiapine': {
      add: usualIntroduction,
      caution: ["Observar efeitos adversos aditivos e reavaliar a necessidade de ajuste de dose.","Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação."],
    },
    'combining-valproic-acid-risperidone': {
      add: usualIntroduction,
      monitor: ["Acompanhar resposta clínica e concentração sérica de valproato."],
      caution: ["A risperidona pode alterar as concentrações de valproato. Os dados citados pela fonte são divergentes.","Há relatos de edema generalizado relacionado à dose.","Antipsicóticos podem reduzir o limiar convulsivo. Considerar esse risco quando o valproato for usado como anticonvulsivante."],
    },
    'combining-valproic-acid-topiramate': {
      add: usualIntroduction,
      monitor: ["Acompanhar resposta e tolerabilidade após a adição, a retirada ou a mudança de dose de um dos medicamentos."],
      caution: ["O topiramato pode aumentar discretamente a depuração do valproato e reduzir seus níveis plasmáticos.","O valproato pode aumentar os níveis de topiramato em cerca de 15%. Considerar isso ao retirar o valproato."],
    },
    'combining-valproic-acid-ziprasidone': {
      add: usualIntroduction,
      caution: ["Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação.","Vigiar especialmente em pessoas idosas ou debilitadas.","Antipsicóticos podem reduzir o limiar convulsivo. Considerar esse risco quando o valproato for usado como anticonvulsivante."],
    },
    'combining-ziprasidone-aripiprazole': {
      caution: ["Os efeitos anticolinérgicos podem se somar."],
      discouraged: true,
    },
    'combining-ziprasidone-carbamazepine': {
      add: usualIntroduction,
      caution: ["A fonte descreve a possibilidade de efeito aditivo.","A indução do CYP3A4 pela carbamazepina pode reduzir modestamente os níveis de ziprasidona. A fonte considera improvável a necessidade de ajuste por essa interação."],
    },
    'combining-ziprasidone-gabapentin': {
      add: usualIntroduction,
      caution: ["A fonte não relata interação farmacocinética para este par. Vigiar efeitos adversos aditivos.","Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação."],
    },
    'combining-ziprasidone-lamotrigine': {
      add: usualIntroduction,
      caution: monitorSedation,
    },
    'combining-ziprasidone-lithium': {
      add: usualIntroduction,
      caution: ["O lítio associado a antipsicóticos pode aumentar o risco de sintomas extrapiramidais e neurotoxicidade."],
    },
    'combining-ziprasidone-olanzapine': {
      caution: ["Os efeitos anticolinérgicos podem se somar."],
      discouraged: true,
    },
    'combining-ziprasidone-quetiapine': {
      caution: ["O risco de prolongamento do QT pode aumentar ao associar quetiapina a outro medicamento que prolongue o QT."],
      discouraged: true,
    },
    'combining-ziprasidone-risperidone': {
      caution: ["A fonte contraindica associar ziprasidona a outro medicamento que prolongue o QT."],
      discouraged: true,
    },
    'combining-ziprasidone-topiramate': {
      add: usualIntroduction,
      caution: ["Reavaliar a dose dos medicamentos conforme resposta e tolerabilidade.","Observar efeitos adversos aditivos.","Ao associar topiramato a fármacos que predispõem à intolerância ao calor, como anticolinérgicos, vigiar redução da sudorese e hipertermia."],
    },
    'combining-ziprasidone-valproic-acid': {
      add: usualIntroduction,
      caution: ["Vigiar sonolência excessiva ou prolongada e depressão respiratória durante a associação.","Vigiar especialmente em pessoas idosas ou debilitadas.","Antipsicóticos podem reduzir o limiar convulsivo. Considerar esse risco quando o valproato for usado como anticonvulsivante."],
    },
  };
})();
