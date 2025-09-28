import React, { useState } from "react";
import styles from "./Card.module.css";
import CardImagem from "./CardImagem";
import CardTitulo from "./CardTitulo";
import CardInfo from "./CardInfo";
import CardTech from "./CardTech";

export function Header({ search, setSearch, selectedType, setSelectedType }) {
   const [dropdownOpen, setDropdownOpen] = useState(false);
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>Galeria de Veículos e Armamentos</h1>
          <div className={styles.subtitle}>Catálogo: tanques, aviões, navios e helicópteros</div>
        </div>
        <nav>
          <a href="index.html">Início</a>
          <a href="#galeria">Galeria</a>
          <a href="#sobre">Sobre</a>
        </nav>
      </header>

      <section className={styles.controls}>
        <input
          id="q"
          type="search"
          placeholder="Pesquisar nome ou país"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div className={`${styles.select} ${dropdownOpen ? styles.open : ""}`}>
          <div
            className={styles.selected}
            onClick={() => setDropdownOpen(open => !open)}
          >
            {selectedType
              ? {
                  tank: "Tanques",
                  aircraft: "Aviões",
                  ship: "Navios",
                  helicopter: "Helicópteros",
                }[selectedType]
              : "Todos os tipos"}
            <span className={styles.arrow}></span>
          </div>
          <div className={styles.options}>
            <div className={styles.option} onClick={() => setSelectedType("")}>
              Todos os tipos
            </div>
            <div className={styles.option} onClick={() => setSelectedType("tank")}>
              Tanques
            </div>
            <div className={styles.option} onClick={() => setSelectedType("aircraft")}>
              Aviões
            </div>
            <div className={styles.option} onClick={() => setSelectedType("ship")}>
              Navios
            </div>
            <div className={styles.option} onClick={() => setSelectedType("helicopter")}>
              Helicópteros
            </div>
          </div>
        </div>
        <button
          id="clear"
          className={styles.button}
          onClick={() => {
            setSearch("");
            setSelectedType("");
          }}
        >
          Limpar
        </button>
      </section>
    </div>
  );
}

export default function Card({ search, selectedType }) {
  const filteredCards = cards.filter(card => {
    const matchText =
      !search ||
      card.name.toLowerCase().includes(search.toLowerCase()) ||
      card.info.toLowerCase().includes(search.toLowerCase());
    const matchType = !selectedType || card.type === selectedType;
    return matchText && matchType;
  });

  return (
    <div className={styles.grid}>
      {filteredCards.map((c) => (
        <article key={c.name} className={styles.card} data-type={c.type} data-name={c.name}>
          <CardImagem src={c.img} alt={c.alt} />
          <CardTitulo>{c.name}</CardTitulo>
          <CardInfo texto={c.info} />
          <CardTech
            velocidade={c.velocidade}
            tripulacao={c.tripulacao}
            armamento={c.armamento}
            curiosidade={c.curiosidade}
          />
        </article>
      ))}
    </div>
  );
}
const cards = [
  {
    type: "aircraft",
    name: "Eurofighter Typhoon",
    img: "https://thecradle-main.oss-eu-central-1.aliyuncs.com/public/articles/5cf4fede-55cf-11f0-bd55-00163e02c055.webp",
    alt: "Avião",
    info: "País: Europa • Introdução: 2003",
    velocidade: "Mach 2",
    tripulacao: "1",
    armamento: "Mísseis ar-ar, bombas guiadas",
    curiosidade: "Desenvolvido por Alemanha, Itália, Reino Unido e Espanha."
  },
  {
    type: "tank",
    name: "T-90",
    img: "https://preview.redd.it/your-non-political-opinion-about-the-t-90m-v0-8kfl6bmnwede1.jpg?width=640&crop=smart&auto=webp&s=b00c8baf59f54d8cb892b4c594382a9b8b81983b",
    alt: "Tanque",
    info: "País: Rússia • Introdução: 1992",
    peso: "46 t",
    tripulacao: "3",
    armamento: "Canhão 125 mm"
  },
  {
    type: "aircraft",
    name: "F-16",
    img: "https://www.sociedademilitar.com.br/wp-content/uploads/2024/12/f-16.png",
    alt: "Avião",
    info: "País: Estados Unidos • Introdução: 1978",
    velocidade: "Mach 2",
    tripulacao: "1",
    armamento: "Mísseis ar-ar"
  },
  {
    type: "ship",
    name: "USS Gerald R. Ford",
    img: "https://www.naval.com.br/blog/wp-content/uploads/2025/06/USS-Gerald-R.-Ford.webp",
    alt: "Navio",
    info: "País: Estados Unidos • Introdução: 2017",
    deslocamento: "100 mil t",
    tripulacao: "4.500",
    curiosidade: "Maior e mais moderno porta-aviões americano."
  },
  {
    type: "helicopter",
    name: "AH-64 Apache",
    img: "https://upload.wikimedia.org/wikipedia/commons/6/66/AH-64D_Apache_Longbow.jpg",
    alt: "Helicóptero",
    info: "País: EUA • Introdução: 1986",
    velocidade: "293 km/h",
    tripulacao: "2",
    armamento: "Canhão 30 mm, foguetes, mísseis Hellfire",
    curiosidade: "Usado em praticamente todos os conflitos dos EUA desde 1990."
  },
  {
    type: "aircraft",
    name: "Dassault Rafale",
    img: "https://www.aereo.jor.br/wp-content/uploads//2024/01/Dassault-Rafale.jpg",
    alt: "Avião",
    info: "País: França • Introdução: 2001",
    velocidade: "Mach 1,8",
    tripulacao: "1-2",
    armamento: "Mísseis, canhões, bombas guiadas",
    curiosidade: "Capaz de operar tanto em porta-aviões quanto em terra."
  },
  {
    type: "aircraft",
    name: "B-2 Spirit",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/B-2_Spirits_on_Deployment_to_Indo-Asia-Pacific.jpg/330px-B-2_Spirits_on_Deployment_to_Indo-Asia-Pacific.jpg",
    alt: "Avião",
    info: "País: EUA • Introdução: 1997",
    velocidade: "Mach 0,95",
    tripulacao: "2",
    armamento: "Bombas nucleares e convencionais",
    curiosidade: "Totalmente furtivo, difícil de detectar por radares."
  },
  {
    type: "aircraft",
    name: "MiG-29",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/VVS_100th_IMG_0691_%287727464290%29_%28cropped%29.jpg/330px-VVS_100th_IMG_0691_%287727464290%29_%28cropped%29.jpg",
    alt: "Avião",
    info: "País: Rússia • Introdução: 1983",
    velocidade: "Mach 2,25",
    tripulacao: "1",
    armamento: "Canhão 30 mm, mísseis ar-ar",
    curiosidade: "Extremamente ágil em combate aéreo."
  },
  {
    type: "aircraft",
    name: "Lockheed C-130 Hercules",
    img: "https://upload.wikimedia.org/wikipedia/commons/c/cc/Lockheed_C-130_Hercules.jpg",
    alt: "Avião",
    info: "País: EUA • Introdução: 1956",
    velocidade: "592 km/h",
    tripulacao: "5",
    armamento: "Nenhum (aeronave de transporte)",
    curiosidade: "Amplamente usado em missões de carga e humanitárias."
  },
  {
    type: "aircraft",
    name: "F-22 Raptor",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Lockheed_Martin_F-22A_Raptor_JSOH.jpg/960px-Lockheed_Martin_F-22A_Raptor_JSOH.jpg",
    alt: "Avião",
    info: "País: EUA • Introdução: 2005",
    velocidade: "Mach 2",
    tripulacao: "1",
    armamento: "Mísseis ar-ar, bombas guiadas",
    curiosidade: "Primeiro caça de 5ª geração em operação no mundo."
  },
  {
    type: "aircraft",
    name: "Su-57",
    img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiWH6mURjwFolze2gA7oqPySCFveLS82FexCRHYInZLuQXqyWCPlkggAv5VFfq2mGBtINL1Svf4iNyxpPKGnBQrabDm8BpcMJyDJC-QdewuqSA5mOw0cQiarUxB0ACHeiGv6YEu4zlO-Ls/s1600/SU-57+VID+2.jpg",
    alt: "Avião",
    info: "País: Rússia • Introdução: 2020",
    velocidade: "Mach 2",
    tripulacao: "1",
    armamento: "Canhão 30 mm, mísseis ar-ar/ar-terra",
    curiosidade: "Possui design furtivo e supermanobrabilidade."
  },
  {
    type: "aircraft",
    name: "Mirage 2000",
    img: "https://8a17c282.delivery.rocketcdn.me/wp-content/uploads/2019/08/Mirage2000-5-de-lArmee-de-lair-hellenique.jpg",
    alt: "Avião",
    info: "País: França • Introdução: 1984",
    velocidade: "Mach 2,2",
    tripulacao: "1",
    armamento: "Mísseis ar-ar, bombas guiadas",
    curiosidade: "Usado por mais de 9 países, inclusive o Brasil."
  },
  {
    type: "tank",
    name: "Leopard 2A7",
    img: "https://staticfiles.warthunder.com/upload/image/0_2023/12_December/Leopard/460x259_05_leopard_2a7v_a36102d1d046fd890115b2e413756f68.jpg",
    alt: "Tanque",
    info: "País: Alemanha • Introdução: 2014",
    tripulacao: "4",
    armamento: "Canhão 120 mm",
    curiosidade: "Considerado um dos tanques mais avançados do mundo."
  },
  {
    type: "tank",
    name: "Challenger 2",
    img: "https://upload.wikimedia.org/wikipedia/commons/3/30/Challenger_2_Main_Battle_Tank_patrolling_outside_Basra%2C_Iraq_MOD_45148325.jpg",
    alt: "Tanque",
    info: "País: Reino Unido • Introdução: 1994",
    tripulacao: "4",
    armamento: "Canhão 120 mm",
    curiosidade: "Reconhecido por sua blindagem extremamente resistente."
  },
  {
    type: "tank",
    name: "T-14 Armata",
    img: "https://www.forte.jor.br/wp-content/uploads/2016/03/T-14-Armata-1.jpg",
    alt: "Tanque",
    info: "País: Rússia • Introdução: 2015",
    tripulacao: "3",
    armamento: "Canhão 125 mm, metralhadoras",
    curiosidade: "Primeiro tanque com tripulação totalmente protegida em cápsula blindada."
  },
  {
    type: "tank",
    name: "K2 Black Panther",
    img: "https://cdn.net-maquettes.com/2024/12/K2-Black-Panther.webp",
    alt: "Tanque",
    info: "País: Coreia do Sul • Introdução: 2014",
    tripulacao: "3",
    armamento: "Canhão 120 mm",
    curiosidade: "Possui sistemas de mira avançados e suspensão automática."
  },
  {
    type: "tank",
    name: "Leclerc",
    img: "https://th.bing.com/th/id/R.d7c6a8edec7f81b69b964525cb6776e7?rik=5QgXTP%2bjdHLRhg&riu=http%3a%2f%2f4.bp.blogspot.com%2f-d40sxaWkUAU%2fUQCyAAHOwoI%2fAAAAAAAArnw%2fMv2UsP2PLiA%2fs1600%2fAMX-56-LeClerc-1-1024x768.jpg&ehk=dYBv7ISGn92%2f0RpAsdGUFh6ey66K5V5SYNuq2esxF1I%3d&risl=&pid=ImgRaw&r=0",
    alt: "Tanque",
    info: "País: França • Introdução: 1992",
    tripulacao: "3",
    armamento: "Canhão 120 mm",
    curiosidade: "Considerado muito rápido para um tanque principal de batalha."
  },
  {
    type: "tank",
    name: "Type 99",
    img: "https://th.bing.com/th/id/R.3af0cd0da31bae593685456101270a56?rik=SJIM38YyUV9VVg&pid=ImgRaw&r=0",
    alt: "Tanque",
    info: "País: China • Introdução: 2001",
    tripulacao: "3",
    armamento: "Canhão 125 mm",
    curiosidade: "Inclui blindagem reativa explosiva e sistemas de fogo automatizados."
  },
  {
    type: "tank",
    name: "M1A2 Abrams",
    img: "https://static.encyclopedia.warthunder.com/images/us_m1a2_abrams.png",
    alt: "Tanque",
    info: "País: EUA • Introdução: 1992",
    tripulacao: "4",
    armamento: "Canhão 120 mm",
    curiosidade: "Utiliza blindagem de urânio empobrecido."
  },
  {
    type: "ship",
    name: "Porta-aviões Nimitz",
    img: "https://www.naval.com.br/blog/wp-content/uploads/2020/12/USS-Nimitz-2.jpg",
    alt: "Navio",
    info: "País: EUA • Introdução: 1975",
    tripulacao: "5.000+",
    curiosidade: "Transporta cerca de 90 aeronaves."
  },
  {
    type: "ship",
    name: "HMS Queen Elizabeth",
    img: "https://www.naval.com.br/blog/wp-content/uploads/2019/10/Ca%C3%A7as-F-35B-do-Reino-Unido-no-HMS-Queen-Elizabeth-3.jpg",
    alt: "Navio",
    info: "País: Reino Unido • Introdução: 2017",
    tripulacao: "1.600",
    curiosidade: "Porta-aviões de nova geração, capaz de operar caças F-35B."
  },
  {
    type: "ship",
    name: "Charles de Gaulle",
    img: "https://www.navalnews.com/wp-content/uploads/2019/02/A-Record-35-Aircraft-Aboard-French-Aircraft-Carrier-Charles-de-Gaulle-1.jpg",
    alt: "Navio",
    info: "País: França • Introdução: 2001",
    tripulacao: "1.950",
    curiosidade: "Único porta-aviões francês, movido a energia nuclear."
  },
  {
    type: "helicopter",
    name: "Sikorsky UH-60 Black Hawk",
    img: "https://upload.wikimedia.org/wikipedia/commons/2/2e/National-Guard-UH-60-Black-Hawk-operations-at-Fort-McCoy.jpg",
    alt: "Helicoptero",
    info: "País: EUA • Introdução: 1979",
    velocidade: "355 km/h",
    tripulacao: "4",
    armamento: "Metralhadoras, foguetes",
    curiosidade: "Muito usado em operações de transporte e resgate."
  },
  {
    type: "helicopter",
    name: "Eurocopter Tiger",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Eurocopter_LE_TIGRE_-_Flickr_-_besopha.jpg/1200px-Eurocopter_LE_TIGRE_-_Flickr_-_besopha.jpg",
    alt: "Helicoptero",
    info: "País: França/Alemanha • Introdução: 2003",
    velocidade: "315 km/h",
    tripulacao: "2",
    armamento: "Canhões, mísseis guiados",
    curiosidade: "Helicóptero de ataque moderno, ágil e furtivo."
  },
  {
    type: "helicopter",
    name: "CH-47 Chinook",
    img: "https://upload.wikimedia.org/wikipedia/commons/a/a0/CH-47_assigned_to_3rd_General_Support_Aviation_Battalion%2C_82nd_Combat_Aviation_Brigade.jpg",
    alt: "Helicoptero",
    info: "País: EUA • Introdução: 1962",
    velocidade: "315 km/h",
    tripulacao: "3",
    armamento: "Metralhadoras",
    curiosidade: "Possui dois rotores e pode transportar até 55 soldados ou carga pesada."
  },
  {
    type: "helicopter",
    name: "Kamov Ka-52 Alligator",
    img: "https://odin.tradoc.army.mil/dotcms/dA/6db9176720ab98a666c911c8162e7d7c/fileAsset/Ka52_%28A%2910ba.jpg",
    alt: "Helicoptero",
    info: "País: Rússia • Introdução: 2011",
    velocidade: "300 km/h",
    tripulacao: "2",
    armamento: "Canhão, mísseis antitanque",
    curiosidade: "Possui rotores coaxiais, dispensando rotor de cauda."
  },
  {
    type: "helicopter",
    name: "AgustaWestland AW101",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/AgustaWestland_HH-101A_Caesar_%28cropped%29.jpg/1200px-AgustaWestland_HH-101A_Caesar_%28cropped%29.jpg",
    alt: "Helicoptero",
    info: "País: Itália/Reino Unido • Introdução: 2000",
    velocidade: "309 km/h",
    tripulacao: "4",
    armamento: "Pode ser configurado para ataque ou transporte",
    curiosidade: "Utilizado para operações de busca e salvamento em mar aberto."
  },
  {
    type: "helicopter",
    name: "Mil Mi-24 Hind",
    img: "https://www.super-hobby.pt/zdjecia/0/8/0/43076_rd.jpg",
    alt: "Helicoptero",
    info: "País: URSS/Rússia • Introdução: 1972",
    velocidade: "335 km/h",
    tripulacao: "2 + 8 soldados transportados",
    armamento: "Canhão 23 mm, foguetes, mísseis guiados",
    curiosidade: 'Apelidado de "Tanque Voador" por sua blindagem.'
  }
];

export function Gallery() {
  return (
    <div className={styles.grid}>
      {cards.map((c) => (
        <article key={c.name} className={styles.card} data-type={c.type} data-name={c.name}>
          <CardImagem src={c.img} alt={c.alt} />
          <CardTitulo>{c.name}</CardTitulo>
          <CardInfo texto={c.info} />
          <CardTech
            velocidade={c.velocidade}
            tripulacao={c.tripulacao}
            armamento={c.armamento}
            curiosidade={c.curiosidade}
          />
        </article>
      ))}
    </div>
  );
}
