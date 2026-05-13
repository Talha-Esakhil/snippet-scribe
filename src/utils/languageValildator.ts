export function languageValidator(language: string) {
  console.log(language);
  switch (language.toLowerCase()) {
    case 'js':
      return 'javascript';
    case 'ts':
      return 'typescript';
    case 'react':
      return 'jsx';
    default:
      return 'javascript';
  }
}
