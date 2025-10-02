export const addRemoveLike = (id: number) => {
  //likes control
  const stringLikes = localStorage.getItem("likes");
  if (stringLikes) {
    //it exists already
    const likes = JSON.parse(stringLikes) as number[];
    const index = likes.findIndex((like) => like === id);
    if (index === -1) {
      //not found
      likes.push(id);
      const stringArray = JSON.stringify(likes);
      localStorage.setItem("likes", stringArray);
    } else {
      //found
      likes.splice(index, 1);
      const stringArray = JSON.stringify(likes);
      localStorage.setItem("likes", stringArray);
    }
  } else {
    //first record
    const likes = [id];
    const stringArray = JSON.stringify(likes);
    localStorage.setItem("likes", stringArray);
  }
};

export const fncIsLike = (id: number): boolean => {
  const stringLike = localStorage.getItem("likes");
  if (stringLike) {
    const likes = JSON.parse(stringLike) as number[];
    const index = likes.findIndex((like) => like === id);
    if (index === -1) return false;
  }
  return true;
};

export const allLikes = () => {
  const stringLikes = localStorage.getItem("likes");
  if (stringLikes) {
    const likes = JSON.parse(stringLikes) as number[];
    return likes;
  }
  return [];
};
