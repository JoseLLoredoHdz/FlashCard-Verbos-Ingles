-- Creacion de la tabla de verbos si no existe
CREATE TABLE IF NOT EXISTS verbs (
    id SERIAL PRIMARY KEY,
    infinitive VARCHAR(100) NOT NULL,
    past_simple VARCHAR(100) NOT NULL,
    past_participle VARCHAR(100) NOT NULL,
    present_participle VARCHAR(100) NOT NULL,
    spanish_translation VARCHAR(255) NOT NULL
);

-- indice opcional para busquedas rapidas por el verbo en infinitivo
CREATE INDEX IF NOT EXISTS idx_verbs_infinitive ON verbs(infinitive);