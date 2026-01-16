const HtmlRenderer = ({ html }: any) => {
  return <div className="html-content" dangerouslySetInnerHTML={{ __html: html }} />
}

export default HtmlRenderer
