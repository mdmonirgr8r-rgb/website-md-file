export const cleanSvg = (m) => m.replace(/\sdata-(fill|stroke)="[^"]*"/g, '');
