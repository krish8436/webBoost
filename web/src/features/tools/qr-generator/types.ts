export const QR_SIZES = [256, 512, 1024] as const
export type QrSize = (typeof QR_SIZES)[number]

export const QR_ERROR_CORRECTION_LEVELS = ['L', 'M', 'Q', 'H'] as const
export type QrErrorCorrectionLevel = (typeof QR_ERROR_CORRECTION_LEVELS)[number]

export const QR_DOWNLOAD_FORMATS = ['png', 'svg'] as const
export type QrDownloadFormat = (typeof QR_DOWNLOAD_FORMATS)[number]

export interface QrOptions {
  size: QrSize
  errorCorrectionLevel: QrErrorCorrectionLevel
  darkColor: string
  lightColor: string
}
