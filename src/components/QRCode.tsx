import React from 'react';
type QRCodeProps = {
  size?: 'small' | 'large';
};
const cells = [
'111111101001101111111',
'100000101111101000001',
'101110101001101011101',
'101110100111101011101',
'101110101010101011101',
'100000101101101000001',
'111111101010101111111',
'000000001110000000000',
'110101111001111010101',
'001111001101000111100',
'111001111010111001011',
'010110000111001110010',
'101011111001111011101',
'000000001101000010101',
'111111101001101110101',
'100000101111001000110',
'101110101010111011001',
'101110100101001010111',
'101110101110111011011',
'100000100011001000010',
'111111101101111011111'];

export function QRCode({ size = 'large' }: QRCodeProps) {
  return (
    <div
      aria-label="Ticket QR code"
      role="img"
      className={`grid grid-cols-[repeat(21,minmax(0,1fr))] gap-px bg-white ${size === 'large' ? 'w-40 p-2' : 'w-16 p-1'}`}>
      
      {cells.flatMap((row, rowIndex) =>
      row.
      split('').
      map((cell, cellIndex) =>
      <span
        key={`${rowIndex}-${cellIndex}`}
        className={`aspect-square ${cell === '1' ? 'bg-slate-950' : 'bg-white'}`} />

      )
      )}
    </div>);

}