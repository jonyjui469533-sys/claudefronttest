type Offset = {
  id: string;
  top: number;
};

export const getActiveEraId = (scrollY: number, offsets: Offset[]) => {
  const threshold = scrollY + 180;
  let activeId = offsets[0]?.id ?? '';

  offsets.forEach((offset) => {
    if (threshold >= offset.top) {
      activeId = offset.id;
    }
  });

  return activeId;
};
