import { MoodType } from './types';

export const MOOD_QUOTES: Record<MoodType | 'neutral', string[]> = {
  increible: [
    "El universo celebra tu luz hoy. Brilla sin disculpas.",
    "Atesora esta energía; es el eco de tu propia armonía.",
    "Estos son los días que construyes en tu memoria.",
    "No es magia, es el resultado de tu sintonía con la vida."
  ],
  bien: [
    "La paz tranquila es el lienzo de la felicidad.",
    "Un buen día es un regalo tejido con pequeños momentos.",
    "Fluye con gratitud, todo está en su lugar.",
    "El equilibrio es la victoria más dulce."
  ],
  normal: [
    "En la quietud habita el equilibrio perfecto.",
    "Incluso el cielo despejado necesita su espacio vacío.",
    "Un día normal es una pausa esencial en tu melodía.",
    "La calma es el terreno donde siembras tus ideas."
  ],
  mal: [
    "Toda tormenta sirve para lavar el horizonte.",
    "Permítete sentir la lluvia, también nutre tus raíces.",
    "Esta nube también pasará, solo estás cruzando la sombra.",
    "El crecimiento a menudo viene disfrazado de incomodidad."
  ],
  horrible: [
    "Incluso en la noche más oscura, las estrellas siguen ahí.",
    "Toda emoción es un mensaje, no una sentencia.",
    "Respira. Sobrevivir hoy ya es un éxito rotundo.",
    "Sé amable contigo mismo, estás librando batallas que nadie ve."
  ],
  neutral: [
    "El universo susurra a quienes saben escuchar el silencio.",
    "Cada día es un lienzo en blanco para tu alma.",
    "Escucha tu interior, ahí residen todas tus respuestas.",
    "Aquí estás, viviendo, evolucionando, transformándote."
  ]
};
