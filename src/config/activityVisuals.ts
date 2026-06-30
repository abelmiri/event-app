import bookClubImage from "../assets/images/activities/book-club.jpg"
import catanImage from "../assets/images/activities/catan.jpg"
import chessImage from "../assets/images/activities/chess.jpg"
import footballImage from "../assets/images/activities/football.jpg"
import mafiaImage from "../assets/images/activities/mafia.jpg"

interface ActivityVisual {
  imageSrc: string
  imageAlt: string
  objectPosition?: string
  photographer: string
  sourceUrl: string
}

const activityVisuals: Record<string, ActivityVisual> = {
  catan: {
    imageSrc: catanImage,
    imageAlt: "جمعی از دوستان در حال بازی رومیزی",
    objectPosition: "center 52%",
    photographer: "Pavel Danilyuk",
    sourceUrl:
      "https://www.pexels.com/photo/friends-playing-a-board-game-together-8111352/",
  },
  mafia: {
    imageSrc: mafiaImage,
    imageAlt: "دوستان در حال گفت‌وگو دور میز بازی",
    objectPosition: "center 45%",
    photographer: "Kevin Malik",
    sourceUrl:
      "https://www.pexels.com/photo/men-having-a-conversation-while-playing-board-game-8762824/",
  },
  chess: {
    imageSrc: chessImage,
    imageAlt: "دو بازیکن در حال مسابقه شطرنج",
    objectPosition: "center 55%",
    photographer: "cottonbro studio",
    sourceUrl: "https://www.pexels.com/photo/people-playing-chess-8427386/",
  },
  football: {
    imageSrc: footballImage,
    imageAlt: "بازیکنان فوتبال در زمین چمن",
    objectPosition: "center 62%",
    photographer: "Daniil Kondrashin",
    sourceUrl: "https://www.pexels.com/photo/men-playing-football-17580162/",
  },
  "book-club": {
    imageSrc: bookClubImage,
    imageAlt: "دو دوست در حال خواندن کتاب با یکدیگر",
    objectPosition: "center 42%",
    photographer: "ROMAN ODINTSOV",
    sourceUrl:
      "https://www.pexels.com/photo/happy-friends-reading-a-book-together-10159325/",
  },
}

export function getActivityVisual(activityId: string) {
  return activityVisuals[activityId]
}
