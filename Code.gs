function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('교과서 너머의 수학 탐구')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
