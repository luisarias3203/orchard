import { Card } from "../components/Card";
import { Typography } from "../components/Typography";
import type { CardsContent } from "../types";

export function CardsBlock({ title, items }: CardsContent) {
  return (
    <section className="cards">
      <div className="container">
        <Typography
          heading="h2"
          variant="section-title"
          uppercase
          className="cards__heading"
        >
          {title}
        </Typography>
        <ul className="cards__list">
          {items.map(({ id, ...card }) => (
            <li id={`card-${id}`} key={id}>
              <a
                className="card__link"
                href={`#card-${id}`}
                onClick={(event) => console.log(event.currentTarget)}
              >
                <Card id={id} {...card} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
