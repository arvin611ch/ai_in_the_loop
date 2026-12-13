CREATE TABLE IF NOT EXISTS study_board_parts (
  room INTEGER NOT NULL REFERENCES study_board(id),
  revision INTEGER NOT NULL,
  part INTEGER NOT NULL,
  payload TEXT NOT NULL,
  PRIMARY KEY (room, part)
);
