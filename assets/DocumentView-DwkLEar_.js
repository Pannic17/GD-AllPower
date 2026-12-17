import{A as e,Ft as t,Tt as n,U as r,W as i,_t as a,bt as o,ft as s,mt as c,pt as l,xt as u}from"./index-BW_QWqMy.js";import{t as d}from"./SectionHeading-BlbHylol.js";function f(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var p=f();function m(e){p=e}var ee={exec:()=>null};function h(e,t=``){let n=typeof e==`string`?e:e.source,r={replace:(e,t)=>{let i=typeof t==`string`?t:t.source;return i=i.replace(g.caret,`$1`),n=n.replace(e,i),r},getRegex:()=>new RegExp(n,t)};return r}var te=(()=>{try{return!0}catch{return!1}})(),g={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] +\S/,listReplaceTask:/^\[[ xX]\] +/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:e=>RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:e=>RegExp(`^ {0,${Math.min(3,e-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),hrRegex:e=>RegExp(`^ {0,${Math.min(3,e-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),fencesBeginRegex:e=>RegExp(`^ {0,${Math.min(3,e-1)}}(?:\`\`\`|~~~)`),headingBeginRegex:e=>RegExp(`^ {0,${Math.min(3,e-1)}}#`),htmlBeginRegex:e=>RegExp(`^ {0,${Math.min(3,e-1)}}<(?:[a-z].*>|!--)`,`i`),blockquoteBeginRegex:e=>RegExp(`^ {0,${Math.min(3,e-1)}}>`)},ne=/^(?:[ \t]*(?:\n|$))+/,re=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,ie=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,_=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,ae=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,v=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,y=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,oe=h(y).replace(/bull/g,v).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,``).getRegex(),se=h(y).replace(/bull/g,v).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),ce=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,b=/^[^\n]+/,x=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/,le=h(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace(`label`,x).replace(`title`,/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),ue=h(/^(bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,v).getRegex(),S=`address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul`,de=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,fe=h(`^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))`,`i`).replace(`comment`,de).replace(`tag`,S).replace(`attribute`,/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),pe=h(ce).replace(`hr`,_).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`|lheading`,``).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace(`list`,` {0,3}(?:[*+-]|1[.)])[ \\t]`).replace(`html`,`</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)`).replace(`tag`,S).getRegex(),me={blockquote:h(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace(`paragraph`,pe).getRegex(),code:re,def:le,fences:ie,heading:ae,hr:_,html:fe,lheading:oe,list:ue,newline:ne,paragraph:pe,table:ee,text:b},he=h(`^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)`).replace(`hr`,_).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`blockquote`,` {0,3}>`).replace(`code`,`(?: {4}| {0,3}	)[^\\n]`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace(`list`,` {0,3}(?:[*+-]|1[.)])[ \\t]`).replace(`html`,`</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)`).replace(`tag`,S).getRegex(),ge={...me,lheading:se,table:he,paragraph:h(ce).replace(`hr`,_).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`|lheading`,``).replace(`table`,he).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace(`list`,` {0,3}(?:[*+-]|1[.)])[ \\t]`).replace(`html`,`</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)`).replace(`tag`,S).getRegex()},_e={...me,html:h(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace(`comment`,de).replace(/tag/g,`(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b`).getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:ee,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:h(ce).replace(`hr`,_).replace(`heading`,` *#{1,6} *[^
]`).replace(`lheading`,oe).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`|fences`,``).replace(`|list`,``).replace(`|html`,``).replace(`|tag`,``).getRegex()},ve=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,ye=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,be=/^( {2,}|\\)\n(?!\s*$)/,xe=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,C=/[\p{P}\p{S}]/u,Se=/[\s\p{P}\p{S}]/u,Ce=/[^\s\p{P}\p{S}]/u,we=h(/^((?![*_])punctSpace)/,`u`).replace(/punctSpace/g,Se).getRegex(),Te=/(?!~)[\p{P}\p{S}]/u,Ee=/(?!~)[\s\p{P}\p{S}]/u,De=/(?:[^\s\p{P}\p{S}]|~)/u,Oe=h(/link|precode-code|html/,`g`).replace(`link`,/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace(`precode-`,te?"(?<!`)()":"(^^|[^`])").replace(`code`,/(?<b>`+)[^`]+\k<b>(?!`)/).replace(`html`,/<(?! )[^<>]*?>/).getRegex(),ke=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,Ae=h(ke,`u`).replace(/punct/g,C).getRegex(),w=h(ke,`u`).replace(/punct/g,Te).getRegex(),je=`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)`,T=h(je,`gu`).replace(/notPunctSpace/g,Ce).replace(/punctSpace/g,Se).replace(/punct/g,C).getRegex(),Me=h(je,`gu`).replace(/notPunctSpace/g,De).replace(/punctSpace/g,Ee).replace(/punct/g,Te).getRegex(),E=h(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)`,`gu`).replace(/notPunctSpace/g,Ce).replace(/punctSpace/g,Se).replace(/punct/g,C).getRegex(),Ne=h(/^~~?(?:((?!~)punct)|[^\s~])/,`u`).replace(/punct/g,C).getRegex(),Pe=h(`^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,Ce).replace(/punctSpace/g,Se).replace(/punct/g,C).getRegex(),D=h(/\\(punct)/,`gu`).replace(/punct/g,C).getRegex(),Fe=h(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace(`scheme`,/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace(`email`,/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),Ie=h(de).replace(`(?:-->|$)`,`-->`).getRegex(),Le=h(`^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>`).replace(`comment`,Ie).replace(`attribute`,/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),Re=/(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/,O=h(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?\s*\)/).replace(`label`,Re).replace(`href`,/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace(`title`,/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),k=h(/^!?\[(label)\]\[(ref)\]/).replace(`label`,Re).replace(`ref`,x).getRegex(),A=h(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,x).getRegex(),ze=h(`reflink|nolink(?!\\()`,`g`).replace(`reflink`,k).replace(`nolink`,A).getRegex(),Be=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,Ve={_backpedal:ee,anyPunctuation:D,autolink:Fe,blockSkip:Oe,br:be,code:ye,del:ee,delLDelim:ee,delRDelim:ee,emStrongLDelim:Ae,emStrongRDelimAst:T,emStrongRDelimUnd:E,escape:ve,link:O,nolink:A,punctuation:we,reflink:k,reflinkSearch:ze,tag:Le,text:xe,url:ee},He={...Ve,link:h(/^!?\[(label)\]\((.*?)\)/).replace(`label`,Re).getRegex(),reflink:h(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace(`label`,Re).getRegex()},j={...Ve,emStrongRDelimAst:Me,emStrongLDelim:w,delLDelim:Ne,delRDelim:Pe,url:h(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace(`protocol`,Be).replace(`email`,/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:h(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace(`protocol`,Be).getRegex()},Ue={...j,br:h(be).replace(`{2,}`,`*`).getRegex(),text:h(j.text).replace(`\\b_`,`\\b_| {2,}\\n`).replace(/\{2,\}/g,`*`).getRegex()},We={normal:me,gfm:ge,pedantic:_e},Ge={normal:Ve,gfm:j,breaks:Ue,pedantic:He},Ke={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},qe=e=>Ke[e];function M(e,t){if(t){if(g.escapeTest.test(e))return e.replace(g.escapeReplace,qe)}else if(g.escapeTestNoEncode.test(e))return e.replace(g.escapeReplaceNoEncode,qe);return e}function Je(e){try{e=encodeURI(e).replace(g.percentDecode,`%`)}catch{return null}return e}function N(e,t){let n=e.replace(g.findPipe,(e,t,n)=>{let r=!1,i=t;for(;--i>=0&&n[i]===`\\`;)r=!r;return r?`|`:` |`}).split(g.splitPipe),r=0;if(n[0].trim()||n.shift(),n.length>0&&!n.at(-1)?.trim()&&n.pop(),t){if(n.length>t)n.splice(t);else for(;n.length<t;)n.push(``)}for(;r<n.length;r++)n[r]=n[r].trim().replace(g.slashPipe,`|`);return n}function P(e,t,n){let r=e.length;if(r===0)return``;let i=0;for(;i<r;){let a=e.charAt(r-i-1);if(a===t&&!n)i++;else if(a!==t&&n)i++;else break}return e.slice(0,r-i)}function Ye(e,t){if(e.indexOf(t[1])===-1)return-1;let n=0;for(let r=0;r<e.length;r++)if(e[r]===`\\`)r++;else if(e[r]===t[0])n++;else if(e[r]===t[1]&&(n--,n<0))return r;return n>0?-2:-1}function Xe(e,t=0){let n=t,r=``;for(let t of e)if(t===`	`){let e=4-n%4;r+=` `.repeat(e),n+=e}else r+=t,n++;return r}function Ze(e,t,n,r,i){let a=t.href,o=t.title||null,s=e[1].replace(i.other.outputLinkReplace,`$1`);r.state.inLink=!0;let c={type:e[0].charAt(0)===`!`?`image`:`link`,raw:n,href:a,title:o,text:s,tokens:r.inlineTokens(s)};return r.state.inLink=!1,c}function Qe(e,t,n){let r=e.match(n.other.indentCodeCompensation);if(r===null)return t;let i=r[1];return t.split(`
`).map(e=>{let t=e.match(n.other.beginningSpace);if(t===null)return e;let[r]=t;return r.length>=i.length?e.slice(i.length):e}).join(`
`)}var $e=class{options;rules;lexer;constructor(e){this.options=e||p}space(e){let t=this.rules.block.newline.exec(e);if(t&&t[0].length>0)return{type:`space`,raw:t[0]}}code(e){let t=this.rules.block.code.exec(e);if(t){let e=t[0].replace(this.rules.other.codeRemoveIndent,``);return{type:`code`,raw:t[0],codeBlockStyle:`indented`,text:this.options.pedantic?e:P(e,`
`)}}}fences(e){let t=this.rules.block.fences.exec(e);if(t){let e=t[0],n=Qe(e,t[3]||``,this.rules);return{type:`code`,raw:e,lang:t[2]?t[2].trim().replace(this.rules.inline.anyPunctuation,`$1`):t[2],text:n}}}heading(e){let t=this.rules.block.heading.exec(e);if(t){let e=t[2].trim();if(this.rules.other.endingHash.test(e)){let t=P(e,`#`);(this.options.pedantic||!t||this.rules.other.endingSpaceChar.test(t))&&(e=t.trim())}return{type:`heading`,raw:t[0],depth:t[1].length,text:e,tokens:this.lexer.inline(e)}}}hr(e){let t=this.rules.block.hr.exec(e);if(t)return{type:`hr`,raw:P(t[0],`
`)}}blockquote(e){let t=this.rules.block.blockquote.exec(e);if(t){let e=P(t[0],`
`).split(`
`),n=``,r=``,i=[];for(;e.length>0;){let t=!1,a=[],o=0;for(;o<e.length;o++)if(this.rules.other.blockquoteStart.test(e[o]))a.push(e[o]),t=!0;else if(!t)a.push(e[o]);else break;e=e.slice(o);let s=a.join(`
`),c=s.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,``);n=n?`${n}
${s}`:s,r=r?`${r}
${c}`:c;let l=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(c,i,!0),this.lexer.state.top=l,e.length===0)break;let u=i.at(-1);if(u?.type===`code`)break;if(u?.type===`blockquote`){let t=u,a=t.raw+`
`+e.join(`
`),o=this.blockquote(a);i[i.length-1]=o,n=n.substring(0,n.length-t.raw.length)+o.raw,r=r.substring(0,r.length-t.text.length)+o.text;break}if(u?.type===`list`){let t=u,a=t.raw+`
`+e.join(`
`),o=this.list(a);i[i.length-1]=o,n=n.substring(0,n.length-u.raw.length)+o.raw,r=r.substring(0,r.length-t.raw.length)+o.raw,e=a.substring(i.at(-1).raw.length).split(`
`)}}return{type:`blockquote`,raw:n,tokens:i,text:r}}}list(e){let t=this.rules.block.list.exec(e);if(t){let n=t[1].trim(),r=n.length>1,i={type:`list`,raw:``,ordered:r,start:r?+n.slice(0,-1):``,loose:!1,items:[]};n=r?`\\d{1,9}\\${n.slice(-1)}`:`\\${n}`,this.options.pedantic&&(n=r?n:`[*+-]`);let a=this.rules.other.listItemRegex(n),o=!1;for(;e;){let n=!1,r=``,s=``;if(!(t=a.exec(e))||this.rules.block.hr.test(e))break;r=t[0],e=e.substring(r.length);let c=Xe(t[2].split(`
`,1)[0],t[1].length),l=e.split(`
`,1)[0],u=!c.trim(),d=0;if(this.options.pedantic?(d=2,s=c.trimStart()):u?d=t[1].length+1:(d=c.search(this.rules.other.nonSpaceChar),d=d>4?1:d,s=c.slice(d),d+=t[1].length),u&&this.rules.other.blankLine.test(l)&&(r+=l+`
`,e=e.substring(l.length+1),n=!0),!n){let t=this.rules.other.nextBulletRegex(d),n=this.rules.other.hrRegex(d),i=this.rules.other.fencesBeginRegex(d),a=this.rules.other.headingBeginRegex(d),o=this.rules.other.htmlBeginRegex(d),f=this.rules.other.blockquoteBeginRegex(d);for(;e;){let p=e.split(`
`,1)[0],m;if(l=p,this.options.pedantic?(l=l.replace(this.rules.other.listReplaceNesting,`  `),m=l):m=l.replace(this.rules.other.tabCharGlobal,`    `),i.test(l)||a.test(l)||o.test(l)||f.test(l)||t.test(l)||n.test(l))break;if(m.search(this.rules.other.nonSpaceChar)>=d||!l.trim())s+=`
`+m.slice(d);else{if(u||c.replace(this.rules.other.tabCharGlobal,`    `).search(this.rules.other.nonSpaceChar)>=4||i.test(c)||a.test(c)||n.test(c))break;s+=`
`+l}u=!l.trim(),r+=p+`
`,e=e.substring(p.length+1),c=m.slice(d)}}i.loose||(o?i.loose=!0:this.rules.other.doubleBlankLine.test(r)&&(o=!0)),i.items.push({type:`list_item`,raw:r,task:!!this.options.gfm&&this.rules.other.listIsTask.test(s),loose:!1,text:s,tokens:[]}),i.raw+=r}let s=i.items.at(-1);if(s)s.raw=s.raw.trimEnd(),s.text=s.text.trimEnd();else return;i.raw=i.raw.trimEnd();for(let e of i.items){if(this.lexer.state.top=!1,e.tokens=this.lexer.blockTokens(e.text,[]),e.task){if(e.text=e.text.replace(this.rules.other.listReplaceTask,``),e.tokens[0]?.type===`text`||e.tokens[0]?.type===`paragraph`){e.tokens[0].raw=e.tokens[0].raw.replace(this.rules.other.listReplaceTask,``),e.tokens[0].text=e.tokens[0].text.replace(this.rules.other.listReplaceTask,``);for(let e=this.lexer.inlineQueue.length-1;e>=0;e--)if(this.rules.other.listIsTask.test(this.lexer.inlineQueue[e].src)){this.lexer.inlineQueue[e].src=this.lexer.inlineQueue[e].src.replace(this.rules.other.listReplaceTask,``);break}}let t=this.rules.other.listTaskCheckbox.exec(e.raw);if(t){let n={type:`checkbox`,raw:t[0]+` `,checked:t[0]!==`[ ]`};e.checked=n.checked,i.loose?e.tokens[0]&&[`paragraph`,`text`].includes(e.tokens[0].type)&&`tokens`in e.tokens[0]&&e.tokens[0].tokens?(e.tokens[0].raw=n.raw+e.tokens[0].raw,e.tokens[0].text=n.raw+e.tokens[0].text,e.tokens[0].tokens.unshift(n)):e.tokens.unshift({type:`paragraph`,raw:n.raw,text:n.raw,tokens:[n]}):e.tokens.unshift(n)}}if(!i.loose){let t=e.tokens.filter(e=>e.type===`space`);i.loose=t.length>0&&t.some(e=>this.rules.other.anyLine.test(e.raw))}}if(i.loose)for(let e of i.items){e.loose=!0;for(let t of e.tokens)t.type===`text`&&(t.type=`paragraph`)}return i}}html(e){let t=this.rules.block.html.exec(e);if(t)return{type:`html`,block:!0,raw:t[0],pre:t[1]===`pre`||t[1]===`script`||t[1]===`style`,text:t[0]}}def(e){let t=this.rules.block.def.exec(e);if(t){let e=t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal,` `),n=t[2]?t[2].replace(this.rules.other.hrefBrackets,`$1`).replace(this.rules.inline.anyPunctuation,`$1`):``,r=t[3]?t[3].substring(1,t[3].length-1).replace(this.rules.inline.anyPunctuation,`$1`):t[3];return{type:`def`,tag:e,raw:t[0],href:n,title:r}}}table(e){let t=this.rules.block.table.exec(e);if(!t||!this.rules.other.tableDelimiter.test(t[2]))return;let n=N(t[1]),r=t[2].replace(this.rules.other.tableAlignChars,``).split(`|`),i=t[3]?.trim()?t[3].replace(this.rules.other.tableRowBlankLine,``).split(`
`):[],a={type:`table`,raw:t[0],header:[],align:[],rows:[]};if(n.length===r.length){for(let e of r)this.rules.other.tableAlignRight.test(e)?a.align.push(`right`):this.rules.other.tableAlignCenter.test(e)?a.align.push(`center`):this.rules.other.tableAlignLeft.test(e)?a.align.push(`left`):a.align.push(null);for(let e=0;e<n.length;e++)a.header.push({text:n[e],tokens:this.lexer.inline(n[e]),header:!0,align:a.align[e]});for(let e of i)a.rows.push(N(e,a.header.length).map((e,t)=>({text:e,tokens:this.lexer.inline(e),header:!1,align:a.align[t]})));return a}}lheading(e){let t=this.rules.block.lheading.exec(e);if(t){let e=t[1].trim();return{type:`heading`,raw:t[0],depth:t[2].charAt(0)===`=`?1:2,text:e,tokens:this.lexer.inline(e)}}}paragraph(e){let t=this.rules.block.paragraph.exec(e);if(t){let e=t[1].charAt(t[1].length-1)===`
`?t[1].slice(0,-1):t[1];return{type:`paragraph`,raw:t[0],text:e,tokens:this.lexer.inline(e)}}}text(e){let t=this.rules.block.text.exec(e);if(t)return{type:`text`,raw:t[0],text:t[0],tokens:this.lexer.inline(t[0])}}escape(e){let t=this.rules.inline.escape.exec(e);if(t)return{type:`escape`,raw:t[0],text:t[1]}}tag(e){let t=this.rules.inline.tag.exec(e);if(t)return!this.lexer.state.inLink&&this.rules.other.startATag.test(t[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(t[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(t[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(t[0])&&(this.lexer.state.inRawBlock=!1),{type:`html`,raw:t[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:t[0]}}link(e){let t=this.rules.inline.link.exec(e);if(t){let e=t[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(e)){if(!this.rules.other.endAngleBracket.test(e))return;let t=P(e.slice(0,-1),`\\`);if((e.length-t.length)%2==0)return}else{let e=Ye(t[2],`()`);if(e===-2)return;if(e>-1){let n=(t[0].indexOf(`!`)===0?5:4)+t[1].length+e;t[2]=t[2].substring(0,e),t[0]=t[0].substring(0,n).trim(),t[3]=``}}let n=t[2],r=``;if(this.options.pedantic){let e=this.rules.other.pedanticHrefTitle.exec(n);e&&(n=e[1],r=e[3])}else r=t[3]?t[3].slice(1,-1):``;return n=n.trim(),this.rules.other.startAngleBracket.test(n)&&(n=this.options.pedantic&&!this.rules.other.endAngleBracket.test(e)?n.slice(1):n.slice(1,-1)),Ze(t,{href:n&&n.replace(this.rules.inline.anyPunctuation,`$1`),title:r&&r.replace(this.rules.inline.anyPunctuation,`$1`)},t[0],this.lexer,this.rules)}}reflink(e,t){let n;if((n=this.rules.inline.reflink.exec(e))||(n=this.rules.inline.nolink.exec(e))){let e=t[(n[2]||n[1]).replace(this.rules.other.multipleSpaceGlobal,` `).toLowerCase()];if(!e){let e=n[0].charAt(0);return{type:`text`,raw:e,text:e}}return Ze(n,e,n[0],this.lexer,this.rules)}}emStrong(e,t,n=``){let r=this.rules.inline.emStrongLDelim.exec(e);if(!(!r||!r[1]&&!r[2]&&!r[3]&&!r[4]||r[4]&&n.match(this.rules.other.unicodeAlphaNumeric))&&(!(r[1]||r[3])||!n||this.rules.inline.punctuation.exec(n))){let n=[...r[0]].length-1,i,a,o=n,s=0,c=r[0][0]===`*`?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(c.lastIndex=0,t=t.slice(-1*e.length+n);(r=c.exec(t))!==null;){if(i=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!i)continue;if(a=[...i].length,r[3]||r[4]){o+=a;continue}if((r[5]||r[6])&&n%3&&!((n+a)%3)){s+=a;continue}if(o-=a,o>0)continue;a=Math.min(a,a+o+s);let t=[...r[0]][0].length,c=e.slice(0,n+r.index+t+a);if(Math.min(n,a)%2){let e=c.slice(1,-1);return{type:`em`,raw:c,text:e,tokens:this.lexer.inlineTokens(e)}}let l=c.slice(2,-2);return{type:`strong`,raw:c,text:l,tokens:this.lexer.inlineTokens(l)}}}}codespan(e){let t=this.rules.inline.code.exec(e);if(t){let e=t[2].replace(this.rules.other.newLineCharGlobal,` `),n=this.rules.other.nonSpaceChar.test(e),r=this.rules.other.startingSpaceChar.test(e)&&this.rules.other.endingSpaceChar.test(e);return n&&r&&(e=e.substring(1,e.length-1)),{type:`codespan`,raw:t[0],text:e}}}br(e){let t=this.rules.inline.br.exec(e);if(t)return{type:`br`,raw:t[0]}}del(e,t,n=``){let r=this.rules.inline.delLDelim.exec(e);if(r&&(!r[1]||!n||this.rules.inline.punctuation.exec(n))){let n=[...r[0]].length-1,i,a,o=n,s=this.rules.inline.delRDelim;for(s.lastIndex=0,t=t.slice(-1*e.length+n);(r=s.exec(t))!==null;){if(i=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!i||(a=[...i].length,a!==n))continue;if(r[3]||r[4]){o+=a;continue}if(o-=a,o>0)continue;a=Math.min(a,a+o);let t=[...r[0]][0].length,s=e.slice(0,n+r.index+t+a),c=s.slice(n,-n);return{type:`del`,raw:s,text:c,tokens:this.lexer.inlineTokens(c)}}}}autolink(e){let t=this.rules.inline.autolink.exec(e);if(t){let e,n;return t[2]===`@`?(e=t[1],n=`mailto:`+e):(e=t[1],n=e),{type:`link`,raw:t[0],text:e,href:n,tokens:[{type:`text`,raw:e,text:e}]}}}url(e){let t;if(t=this.rules.inline.url.exec(e)){let e,n;if(t[2]===`@`)e=t[0],n=`mailto:`+e;else{let r;do r=t[0],t[0]=this.rules.inline._backpedal.exec(t[0])?.[0]??``;while(r!==t[0]);e=t[0],n=t[1]===`www.`?`http://`+t[0]:t[0]}return{type:`link`,raw:t[0],text:e,href:n,tokens:[{type:`text`,raw:e,text:e}]}}}inlineText(e){let t=this.rules.inline.text.exec(e);if(t){let e=this.lexer.state.inRawBlock;return{type:`text`,raw:t[0],text:t[0],escaped:e}}}},F=class e{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||p,this.options.tokenizer=this.options.tokenizer||new $e,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};let t={other:g,block:We.normal,inline:Ge.normal};this.options.pedantic?(t.block=We.pedantic,t.inline=Ge.pedantic):this.options.gfm&&(t.block=We.gfm,t.inline=this.options.breaks?Ge.breaks:Ge.gfm),this.tokenizer.rules=t}static get rules(){return{block:We,inline:Ge}}static lex(t,n){return new e(n).lex(t)}static lexInline(t,n){return new e(n).inlineTokens(t)}lex(e){e=e.replace(g.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let e=0;e<this.inlineQueue.length;e++){let t=this.inlineQueue[e];this.inlineTokens(t.src,t.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[],n=!1){for(this.tokenizer.lexer=this,this.options.pedantic&&(e=e.replace(g.tabCharGlobal,`    `).replace(g.spaceLine,``));e;){let r;if(this.options.extensions?.block?.some(n=>(r=n.call({lexer:this},e,t))?(e=e.substring(r.raw.length),t.push(r),!0):!1))continue;if(r=this.tokenizer.space(e)){e=e.substring(r.raw.length);let n=t.at(-1);r.raw.length===1&&n!==void 0?n.raw+=`
`:t.push(r);continue}if(r=this.tokenizer.code(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.text,this.inlineQueue.at(-1).src=n.text):t.push(r);continue}if((r=this.tokenizer.fences(e))||(r=this.tokenizer.heading(e))||(r=this.tokenizer.hr(e))||(r=this.tokenizer.blockquote(e))||(r=this.tokenizer.list(e))||(r=this.tokenizer.html(e))){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.def(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.raw,this.inlineQueue.at(-1).src=n.text):this.tokens.links[r.tag]||(this.tokens.links[r.tag]={href:r.href,title:r.title},t.push(r));continue}if((r=this.tokenizer.table(e))||(r=this.tokenizer.lheading(e))){e=e.substring(r.raw.length),t.push(r);continue}let i=e;if(this.options.extensions?.startBlock){let t=1/0,n=e.slice(1),r;this.options.extensions.startBlock.forEach(e=>{r=e.call({lexer:this},n),typeof r==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(i=e.substring(0,t+1))}if(this.state.top&&(r=this.tokenizer.paragraph(i))){let a=t.at(-1);n&&a?.type===`paragraph`?(a.raw+=(a.raw.endsWith(`
`)?``:`
`)+r.raw,a.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=a.text):t.push(r),n=i.length!==e.length,e=e.substring(r.raw.length)}else if(r=this.tokenizer.text(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=n.text):t.push(r)}else if(e){let t=`Infinite loop on byte: `+e.charCodeAt(0);if(this.options.silent){console.error(t);break}throw Error(t)}}return this.state.top=!0,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}inlineTokens(e,t=[]){this.tokenizer.lexer=this;let n=e,r=null;if(this.tokens.links){let e=Object.keys(this.tokens.links);if(e.length>0)for(;(r=this.tokenizer.rules.inline.reflinkSearch.exec(n))!==null;)e.includes(r[0].slice(r[0].lastIndexOf(`[`)+1,-1))&&(n=n.slice(0,r.index)+`[`+`a`.repeat(r[0].length-2)+`]`+n.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(r=this.tokenizer.rules.inline.anyPunctuation.exec(n))!==null;)n=n.slice(0,r.index)+`++`+n.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);let i;for(;(r=this.tokenizer.rules.inline.blockSkip.exec(n))!==null;)i=r[2]?r[2].length:0,n=n.slice(0,r.index+i)+`[`+`a`.repeat(r[0].length-i-2)+`]`+n.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);n=this.options.hooks?.emStrongMask?.call({lexer:this},n)??n;let a=!1,o=``;for(;e;){a||(o=``),a=!1;let r;if(this.options.extensions?.inline?.some(n=>(r=n.call({lexer:this},e,t))?(e=e.substring(r.raw.length),t.push(r),!0):!1))continue;if((r=this.tokenizer.escape(e))||(r=this.tokenizer.tag(e))||(r=this.tokenizer.link(e))){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(r.raw.length);let n=t.at(-1);r.type===`text`&&n?.type===`text`?(n.raw+=r.raw,n.text+=r.text):t.push(r);continue}if((r=this.tokenizer.emStrong(e,n,o))||(r=this.tokenizer.codespan(e))||(r=this.tokenizer.br(e))||(r=this.tokenizer.del(e,n,o))||(r=this.tokenizer.autolink(e))||!this.state.inLink&&(r=this.tokenizer.url(e))){e=e.substring(r.raw.length),t.push(r);continue}let i=e;if(this.options.extensions?.startInline){let t=1/0,n=e.slice(1),r;this.options.extensions.startInline.forEach(e=>{r=e.call({lexer:this},n),typeof r==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(i=e.substring(0,t+1))}if(r=this.tokenizer.inlineText(i)){e=e.substring(r.raw.length),r.raw.slice(-1)!==`_`&&(o=r.raw.slice(-1)),a=!0;let n=t.at(-1);n?.type===`text`?(n.raw+=r.raw,n.text+=r.text):t.push(r)}else if(e){let t=`Infinite loop on byte: `+e.charCodeAt(0);if(this.options.silent){console.error(t);break}throw Error(t)}}return t}},et=class{options;parser;constructor(e){this.options=e||p}space(e){return``}code({text:e,lang:t,escaped:n}){let r=(t||``).match(g.notSpaceStart)?.[0],i=e.replace(g.endingNewline,``)+`
`;return r?`<pre><code class="language-`+M(r)+`">`+(n?i:M(i,!0))+`</code></pre>
`:`<pre><code>`+(n?i:M(i,!0))+`</code></pre>
`}blockquote({tokens:e}){return`<blockquote>
${this.parser.parse(e)}</blockquote>
`}html({text:e}){return e}def(e){return``}heading({tokens:e,depth:t}){return`<h${t}>${this.parser.parseInline(e)}</h${t}>
`}hr(e){return`<hr>
`}list(e){let t=e.ordered,n=e.start,r=``;for(let t=0;t<e.items.length;t++){let n=e.items[t];r+=this.listitem(n)}let i=t?`ol`:`ul`,a=t&&n!==1?` start="`+n+`"`:``;return`<`+i+a+`>
`+r+`</`+i+`>
`}listitem(e){return`<li>${this.parser.parse(e.tokens)}</li>
`}checkbox({checked:e}){return`<input `+(e?`checked="" `:``)+`disabled="" type="checkbox"> `}paragraph({tokens:e}){return`<p>${this.parser.parseInline(e)}</p>
`}table(e){let t=``,n=``;for(let t=0;t<e.header.length;t++)n+=this.tablecell(e.header[t]);t+=this.tablerow({text:n});let r=``;for(let t=0;t<e.rows.length;t++){let i=e.rows[t];n=``;for(let e=0;e<i.length;e++)n+=this.tablecell(i[e]);r+=this.tablerow({text:n})}return r&&=`<tbody>${r}</tbody>`,`<table>
<thead>
`+t+`</thead>
`+r+`</table>
`}tablerow({text:e}){return`<tr>
${e}</tr>
`}tablecell(e){let t=this.parser.parseInline(e.tokens),n=e.header?`th`:`td`;return(e.align?`<${n} align="${e.align}">`:`<${n}>`)+t+`</${n}>
`}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${M(e,!0)}</code>`}br(e){return`<br>`}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:t,tokens:n}){let r=this.parser.parseInline(n),i=Je(e);if(i===null)return r;e=i;let a=`<a href="`+e+`"`;return t&&(a+=` title="`+M(t)+`"`),a+=`>`+r+`</a>`,a}image({href:e,title:t,text:n,tokens:r}){r&&(n=this.parser.parseInline(r,this.parser.textRenderer));let i=Je(e);if(i===null)return M(n);e=i;let a=`<img src="${e}" alt="${M(n)}"`;return t&&(a+=` title="${M(t)}"`),a+=`>`,a}text(e){return`tokens`in e&&e.tokens?this.parser.parseInline(e.tokens):`escaped`in e&&e.escaped?e.text:M(e.text)}},tt=class{strong({text:e}){return e}em({text:e}){return e}codespan({text:e}){return e}del({text:e}){return e}html({text:e}){return e}text({text:e}){return e}link({text:e}){return``+e}image({text:e}){return``+e}br(){return``}checkbox({raw:e}){return e}},I=class e{options;renderer;textRenderer;constructor(e){this.options=e||p,this.options.renderer=this.options.renderer||new et,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new tt}static parse(t,n){return new e(n).parse(t)}static parseInline(t,n){return new e(n).parseInline(t)}parse(e){this.renderer.parser=this;let t=``;for(let n=0;n<e.length;n++){let r=e[n];if(this.options.extensions?.renderers?.[r.type]){let e=r,n=this.options.extensions.renderers[e.type].call({parser:this},e);if(n!==!1||![`space`,`hr`,`heading`,`code`,`table`,`blockquote`,`list`,`html`,`def`,`paragraph`,`text`].includes(e.type)){t+=n||``;continue}}let i=r;switch(i.type){case`space`:t+=this.renderer.space(i);break;case`hr`:t+=this.renderer.hr(i);break;case`heading`:t+=this.renderer.heading(i);break;case`code`:t+=this.renderer.code(i);break;case`table`:t+=this.renderer.table(i);break;case`blockquote`:t+=this.renderer.blockquote(i);break;case`list`:t+=this.renderer.list(i);break;case`checkbox`:t+=this.renderer.checkbox(i);break;case`html`:t+=this.renderer.html(i);break;case`def`:t+=this.renderer.def(i);break;case`paragraph`:t+=this.renderer.paragraph(i);break;case`text`:t+=this.renderer.text(i);break;default:{let e=`Token with "`+i.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return t}parseInline(e,t=this.renderer){this.renderer.parser=this;let n=``;for(let r=0;r<e.length;r++){let i=e[r];if(this.options.extensions?.renderers?.[i.type]){let e=this.options.extensions.renderers[i.type].call({parser:this},i);if(e!==!1||![`escape`,`html`,`link`,`image`,`strong`,`em`,`codespan`,`br`,`del`,`text`].includes(i.type)){n+=e||``;continue}}let a=i;switch(a.type){case`escape`:n+=t.text(a);break;case`html`:n+=t.html(a);break;case`link`:n+=t.link(a);break;case`image`:n+=t.image(a);break;case`checkbox`:n+=t.checkbox(a);break;case`strong`:n+=t.strong(a);break;case`em`:n+=t.em(a);break;case`codespan`:n+=t.codespan(a);break;case`br`:n+=t.br(a);break;case`del`:n+=t.del(a);break;case`text`:n+=t.text(a);break;default:{let e=`Token with "`+a.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return n}},L=class{options;block;constructor(e){this.options=e||p}static passThroughHooks=new Set([`preprocess`,`postprocess`,`processAllTokens`,`emStrongMask`]);static passThroughHooksRespectAsync=new Set([`preprocess`,`postprocess`,`processAllTokens`]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}emStrongMask(e){return e}provideLexer(e=this.block){return e?F.lex:F.lexInline}provideParser(e=this.block){return e?I.parse:I.parseInline}},R=new class{defaults=f();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=I;Renderer=et;TextRenderer=tt;Lexer=F;Tokenizer=$e;Hooks=L;constructor(...e){this.use(...e)}walkTokens(e,t){let n=[];for(let r of e)switch(n=n.concat(t.call(this,r)),r.type){case`table`:{let e=r;for(let r of e.header)n=n.concat(this.walkTokens(r.tokens,t));for(let r of e.rows)for(let e of r)n=n.concat(this.walkTokens(e.tokens,t));break}case`list`:{let e=r;n=n.concat(this.walkTokens(e.items,t));break}default:{let e=r;this.defaults.extensions?.childTokens?.[e.type]?this.defaults.extensions.childTokens[e.type].forEach(r=>{let i=e[r].flat(1/0);n=n.concat(this.walkTokens(i,t))}):e.tokens&&(n=n.concat(this.walkTokens(e.tokens,t)))}}return n}use(...e){let t=this.defaults.extensions||{renderers:{},childTokens:{}};return e.forEach(e=>{let n={...e};if(n.async=this.defaults.async||n.async||!1,e.extensions&&(e.extensions.forEach(e=>{if(!e.name)throw Error(`extension name required`);if(`renderer`in e){let n=t.renderers[e.name];n?t.renderers[e.name]=function(...t){let r=e.renderer.apply(this,t);return r===!1&&(r=n.apply(this,t)),r}:t.renderers[e.name]=e.renderer}if(`tokenizer`in e){if(!e.level||e.level!==`block`&&e.level!==`inline`)throw Error(`extension level must be 'block' or 'inline'`);let n=t[e.level];n?n.unshift(e.tokenizer):t[e.level]=[e.tokenizer],e.start&&(e.level===`block`?t.startBlock?t.startBlock.push(e.start):t.startBlock=[e.start]:e.level===`inline`&&(t.startInline?t.startInline.push(e.start):t.startInline=[e.start]))}`childTokens`in e&&e.childTokens&&(t.childTokens[e.name]=e.childTokens)}),n.extensions=t),e.renderer){let t=this.defaults.renderer||new et(this.defaults);for(let n in e.renderer){if(!(n in t))throw Error(`renderer '${n}' does not exist`);if([`options`,`parser`].includes(n))continue;let r=n,i=e.renderer[r],a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n||``}}n.renderer=t}if(e.tokenizer){let t=this.defaults.tokenizer||new $e(this.defaults);for(let n in e.tokenizer){if(!(n in t))throw Error(`tokenizer '${n}' does not exist`);if([`options`,`rules`,`lexer`].includes(n))continue;let r=n,i=e.tokenizer[r],a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.tokenizer=t}if(e.hooks){let t=this.defaults.hooks||new L;for(let n in e.hooks){if(!(n in t))throw Error(`hook '${n}' does not exist`);if([`options`,`block`].includes(n))continue;let r=n,i=e.hooks[r],a=t[r];t[r]=L.passThroughHooks.has(n)?e=>{if(this.defaults.async&&L.passThroughHooksRespectAsync.has(n))return(async()=>{let n=await i.call(t,e);return a.call(t,n)})();let r=i.call(t,e);return a.call(t,r)}:(...e)=>{if(this.defaults.async)return(async()=>{let n=await i.apply(t,e);return n===!1&&(n=await a.apply(t,e)),n})();let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.hooks=t}if(e.walkTokens){let t=this.defaults.walkTokens,r=e.walkTokens;n.walkTokens=function(e){let n=[];return n.push(r.call(this,e)),t&&(n=n.concat(t.call(this,e))),n}}this.defaults={...this.defaults,...n}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,t){return F.lex(e,t??this.defaults)}parser(e,t){return I.parse(e,t??this.defaults)}parseMarkdown(e){return(t,n)=>{let r={...n},i={...this.defaults,...r},a=this.onError(!!i.silent,!!i.async);if(this.defaults.async===!0&&r.async===!1)return a(Error(`marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise.`));if(typeof t>`u`||t===null)return a(Error(`marked(): input parameter is undefined or null`));if(typeof t!=`string`)return a(Error(`marked(): input parameter is of type `+Object.prototype.toString.call(t)+`, string expected`));if(i.hooks&&(i.hooks.options=i,i.hooks.block=e),i.async)return(async()=>{let n=i.hooks?await i.hooks.preprocess(t):t,r=await(i.hooks?await i.hooks.provideLexer(e):e?F.lex:F.lexInline)(n,i),a=i.hooks?await i.hooks.processAllTokens(r):r;i.walkTokens&&await Promise.all(this.walkTokens(a,i.walkTokens));let o=await(i.hooks?await i.hooks.provideParser(e):e?I.parse:I.parseInline)(a,i);return i.hooks?await i.hooks.postprocess(o):o})().catch(a);try{i.hooks&&(t=i.hooks.preprocess(t));let n=(i.hooks?i.hooks.provideLexer(e):e?F.lex:F.lexInline)(t,i);i.hooks&&(n=i.hooks.processAllTokens(n)),i.walkTokens&&this.walkTokens(n,i.walkTokens);let r=(i.hooks?i.hooks.provideParser(e):e?I.parse:I.parseInline)(n,i);return i.hooks&&(r=i.hooks.postprocess(r)),r}catch(e){return a(e)}}}onError(e,t){return n=>{if(n.message+=`
Please report this to https://github.com/markedjs/marked.`,e){let e=`<p>An error occurred:</p><pre>`+M(n.message+``,!0)+`</pre>`;return t?Promise.resolve(e):e}if(t)return Promise.reject(n);throw n}}};function z(e,t){return R.parse(e,t)}z.options=z.setOptions=function(e){return R.setOptions(e),z.defaults=R.defaults,m(z.defaults),z},z.getDefaults=f,z.defaults=p,z.use=function(...e){return R.use(...e),z.defaults=R.defaults,m(z.defaults),z},z.walkTokens=function(e,t){return R.walkTokens(e,t)},z.parseInline=R.parseInline,z.Parser=I,z.parser=I.parse,z.Renderer=et,z.TextRenderer=tt,z.Lexer=F,z.lexer=F.lex,z.Tokenizer=$e,z.Hooks=L,z.parse=z,z.options,z.setOptions,z.use,z.walkTokens,z.parseInline,I.parse,F.lex;function nt(e,t){this.v=e,this.k=t}function rt(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function it(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(Array.isArray(e)&&(n==null||n===(typeof Symbol<`u`&&[][Symbol.iterator])||n===[][`@@iterator`]))return e;if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(l)throw i}}return s}}function at(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ot(e,t){return it(e,t)||st(e,t)||at()}function st(e,t){if(e){if(typeof e==`string`)return rt(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?rt(e,t):void 0}}function ct(e){var t,n;function r(t,n){try{var a=e[t](n),o=a.value,s=o instanceof nt;Promise.resolve(s?o.v:o).then(function(n){if(s){var c=t===`return`&&o.k?t:`next`;if(!o.k||n.done)return r(c,n);n=e[c](n).value}i(!!a.done,n)},function(e){r(`throw`,e)})}catch(e){i(2,e)}}function i(e,i){e===2?t.reject(i):t.resolve({value:i,done:e}),(t=t.next)?r(t.key,t.arg):n=null}this._invoke=function(e,i){return new Promise(function(a,o){var s={key:e,arg:i,resolve:a,reject:o,next:null};n?n=n.next=s:(t=n=s,r(e,i))})},typeof e.return!=`function`&&(this.return=void 0)}ct.prototype[typeof Symbol==`function`&&Symbol.asyncIterator||`@@asyncIterator`]=function(){return this},ct.prototype.next=function(e){return this._invoke(`next`,e)},ct.prototype.throw=function(e){return this._invoke(`throw`,e)},ct.prototype.return=function(e){return this._invoke(`return`,e)};var lt=Object.entries,ut=Object.keys,dt=Object.setPrototypeOf,ft=Object.isFrozen,B=Object.getPrototypeOf,pt=Object.getOwnPropertyDescriptor,V=Object.freeze,H=Object.seal,mt=Object.create,ht=typeof Reflect<`u`&&Reflect,gt=ht.apply,_t=ht.construct;V||=function(e){return e},H||=function(e){return e},gt||=function(e,t){var n=[...arguments].slice(2);return e.apply(t,n)},_t||=function(e){return new e(...[...arguments].slice(1))};var U=J(Array.prototype.forEach),vt=J(Array.prototype.lastIndexOf),yt=J(Array.prototype.pop),bt=J(Array.prototype.push),xt=J(Array.prototype.slice),St=J(Array.prototype.splice),Ct=Array.isArray,wt=Y(Set),Tt=J(Set.prototype.add),Et=J(Set.prototype.has),Dt=J(Set.prototype.delete),Ot=Y(Map),kt=J(Map.prototype.get),At=J(Map.prototype.set),W=J(String.prototype.toLowerCase),jt=J(String.prototype.toString),Mt=J(String.prototype.match),Nt=J(String.prototype.replace),Pt=J(String.prototype.indexOf),Ft=J(String.prototype.trim),It=J(Number.prototype.toString),Lt=J(Boolean.prototype.toString),Rt=typeof BigInt>`u`?null:J(BigInt.prototype.toString),zt=typeof Symbol>`u`?null:J(Symbol.prototype.toString),G=J(Object.prototype.hasOwnProperty),Bt=J(Object.prototype.toString),Vt=RegExp.prototype.test,K=function(e,t){return e instanceof RegExp&&(e.lastIndex=0),gt(Vt,e,[t])},q=Y(TypeError);function J(e){return function(t){var n=[...arguments].slice(1);return gt(e,t,n)}}function Y(e){return function(){return _t(e,[...arguments])}}function X(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:W;if(dt&&dt(e,null),!Ct(t))return e;let r=t.length;for(;r--;){let i=t[r];if(typeof i==`string`){let e=n(i);e!==i&&(ft(t)||(t[r]=e),i=e)}e[i]=!0}return e}function Ht(e){for(let t=0;t<e.length;t++)G(e,t)||(e[t]=null);return e}function Ut(e){let t=mt(null);for(let r of lt(e)){var n=ot(r,2);let i=n[0],a=n[1];G(e,i)&&(t[i]=Ct(a)?Ht(a):a&&typeof a==`object`&&a.constructor===Object?Ut(a):a)}return t}function Wt(e){let t=mt(null),n=ut(e),r=n.length;for(;r--;)t[n[r]]=e[n[r]];return t}function Gt(e){switch(typeof e){case`string`:return e;case`number`:return It(e);case`boolean`:return Lt(e);case`bigint`:return Rt?Rt(e):`0`;case`symbol`:return zt?zt(e):`Symbol()`;case`undefined`:return Bt(e);case`function`:case`object`:{if(e===null)return Bt(e);let t=e,n=Z(t,`toString`);if(typeof n==`function`){let e=n(t);return typeof e==`string`?e:Bt(e)}return Bt(e)}default:return Bt(e)}}function Z(e,t){for(;e!==null;){let n=pt(e,t);if(n){if(n.get)return J(n.get);if(typeof n.value==`function`)return J(n.value)}e=B(e)}function n(){return null}return n}function Kt(e,t){for(;e!==null;){let n=pt(e,t);if(n)return n.get?J(n.get):null;e=B(e)}return null}function qt(e){if(!e)return!1;try{return K(e,``),!0}catch{return!1}}var Jt=V(`a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr`.split(`.`)),Yt=V(`svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern`.split(`.`)),Xt=V([`feBlend`,`feColorMatrix`,`feComponentTransfer`,`feComposite`,`feConvolveMatrix`,`feDiffuseLighting`,`feDisplacementMap`,`feDistantLight`,`feDropShadow`,`feFlood`,`feFuncA`,`feFuncB`,`feFuncG`,`feFuncR`,`feGaussianBlur`,`feImage`,`feMerge`,`feMergeNode`,`feMorphology`,`feOffset`,`fePointLight`,`feSpecularLighting`,`feSpotLight`,`feTile`,`feTurbulence`]),Zt=V([`animate`,`color-profile`,`cursor`,`discard`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`foreignobject`,`hatch`,`hatchpath`,`mesh`,`meshgradient`,`meshpatch`,`meshrow`,`missing-glyph`,`script`,`set`,`solidcolor`,`unknown`,`use`]),Qt=V(`math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts`.split(`.`)),$t=V([`maction`,`maligngroup`,`malignmark`,`mlongdiv`,`mscarries`,`mscarry`,`msgroup`,`mstack`,`msline`,`msrow`,`semantics`,`annotation`,`annotation-xml`,`mprescripts`,`none`]),en=V([`#text`]),tn=V(`accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns`.split(`.`)),nn=V(`accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan`.split(`.`)),rn=V(`accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns`.split(`.`)),an=V([`xlink:href`,`xml:id`,`xlink:title`,`xml:space`,`xmlns:xlink`]),on=H(/{{[\w\W]*|^[\w\W]*}}/g),sn=H(/<%[\w\W]*|^[\w\W]*%>/g),cn=H(/\${[\w\W]*/g),ln=H(/{{|}}|\${|<%|%>/),un=H(/[^\t\n\f\r ]/),dn=H(/\u0000/g),fn=H(/^data-[\-\w.\u00B7-\uFFFF]+$/),pn=H(/^aria-[\-\w]+$/),mn=H(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),hn=H(/^(?:\w+script|data):/i),gn=H(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),_n=H(/^html$/i),vn=H(/^[a-z][.\w]*(-[.\w]+)+$/i),yn=H(/<[/\w!]/g),bn=H(/<[/\w]/g),xn=H(/<[/\w]|^-?>|--!?>|<!-$/g),Sn=H(/<\/no(script|embed|frames)/i),Cn=H(/\/>/i),wn=H(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),Tn=H(/^[\r\n\t ]+/),Q={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},En=V(X({},[`style`,`script`,`xmp`,`iframe`,`noembed`,`noframes`,`plaintext`,`noscript`])),Dn=V(X({},[`textarea`,`title`])),On=V(X({},[`area`,`base`,`basefont`,`bgsound`,`br`,`col`,`embed`,`frame`,`hr`,`img`,`input`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`])),kn=function(){return typeof window>`u`?null:window},An=function(e,t){if(typeof e!=`object`||typeof e.createPolicy!=`function`)return null;let n=null,r=`data-tt-policy-suffix`;t&&t.hasAttribute(r)&&(n=t.getAttribute(r));let i=`dompurify`+(n?`#`+n:``);try{return e.createPolicy(i,{createHTML(e){return e},createScriptURL(e){return e}})}catch{return console.warn(`TrustedTypes policy `+i+` could not be created.`),null}},jn=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},Mn=function(e,t,n,r){return G(e,t)&&Ct(e[t])?X(r.base?Wt(r.base):{},e[t],r.transform):n},Nn=function(e,t,n){let r=G(e,t)?e[t]:void 0;return r&&typeof r==`object`?Ut(r):n};function Pn(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:kn(),t=e=>Pn(e);if(t.version=`3.5.1`,t.removed=[],!e||!e.document||e.document.nodeType!==Q.document||!e.Element)return t.isSupported=!1,t;let n=e.document,r=n,i=r.currentScript,a=e.HTMLTemplateElement,o=e.Node,s=e.Element,c=e.NodeFilter,l=e.DOMParser,u=e.MutationObserver,d=e.trustedTypes,f=s.prototype,p=Z(f,`remove`),m=Z(f,`removeChild`),ee=Z(f,`removeAttributeNode`),h=Z(f,`nextSibling`),te=Z(f,`childNodes`),g=Z(f,`parentNode`),ne=Z(f,`shadowRoot`),re=Z(f,`attributes`),ie=o&&o.prototype?Z(o.prototype,`nodeType`):null,_=o&&o.prototype?Z(o.prototype,`nodeName`):null,ae=o&&o.prototype?Z(o.prototype,`ownerDocument`):null,v=function(e){return ie?ie(e):e.nodeType},y=function(e){return _?_(e):e.nodeName},oe=Kt(f,`namespaceURI`),se=function(e){return oe?oe(e):e.namespaceURI},ce=function(e){return v(e)===Q.element?re(e):null};if(typeof a==`function`){let e=n.createElement(`template`);e.content&&e.content.ownerDocument&&(n=e.content.ownerDocument)}let b,x=``,le,ue=!1,S=0,de=function(){if(S>0)throw q(`A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.`)},fe=function(e){de(),S++;try{return b.createHTML(e)}finally{S--}},pe=function(e){return b&&We?fe(e):e},me=function(e){de(),S++;try{return b.createScriptURL(e)}finally{S--}},he=function(){return ue||=(le=An(d,i),!0),le},ge=n,_e=ge.implementation,ve=ge.createNodeIterator,ye=ge.createDocumentFragment,be=ge.getElementsByTagName,xe=r.importNode,C=jn();t.isSupported=typeof lt==`function`&&typeof g==`function`&&_e&&_e.createHTMLDocument!==void 0;let Se=on,Ce=sn,we=cn,Te=fn,Ee=pn,De=hn,Oe=gn,ke=vn,Ae=mn,w=null,je=X({},[...Jt,...Yt,...Xt,...Qt,...en]),T=null,Me=X({},[...tn,...nn,...rn,...an]),E=null,Ne=null,Pe=null,D=Object.seal(mt(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}})),Fe=!0,Ie=!0,Le=!1,Re=!0,O=!1,k=!0,A=!1,ze=!1,Be=null,Ve=null,He=!1,j=!1,Ue=!1,We=!1,Ge=!0,Ke=!1,qe=`user-content-`,M=!0,Je=!1,N=null,P=null,Ye=!1,Xe=null,Ze=X({},`annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp`.split(`.`)),Qe=null,$e=X({},[`audio`,`video`,`img`,`source`,`image`,`track`]),F=null,et=X({},[`alt`,`class`,`for`,`id`,`label`,`name`,`pattern`,`placeholder`,`role`,`summary`,`title`,`value`,`style`,`xmlns`]),tt=`http://www.w3.org/1998/Math/MathML`,I=`http://www.w3.org/2000/svg`,L=`http://www.w3.org/1999/xhtml`,R=L,z=!1,nt=null,rt=X({},[tt,I,L],jt),it=V(X({},[`mi`,`mo`,`mn`,`ms`,`mtext`])),at=null,ot=V(X({},[`annotation-xml`])),st=null,ct=V(mt(null)),ut=X({},[`title`,`style`,`font`,`a`,`script`]),dt=null,ft=[`application/xhtml+xml`,`text/html`],B=null,pt=null,ht=null,gt=n.createElement(`form`),_t=function(e){return e instanceof RegExp||e instanceof Function},It=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};e&&typeof e==`object`||(e={}),e=Ut(e),dt=ft.indexOf(e.PARSER_MEDIA_TYPE)===-1?`text/html`:e.PARSER_MEDIA_TYPE,B=dt===`application/xhtml+xml`?jt:W,w=Mn(e,`ALLOWED_TAGS`,je,{transform:B}),T=Mn(e,`ALLOWED_ATTR`,Me,{transform:B}),nt=Mn(e,`ALLOWED_NAMESPACES`,rt,{transform:jt}),F=Mn(e,`ADD_URI_SAFE_ATTR`,et,{transform:B,base:et}),Qe=Mn(e,`ADD_DATA_URI_TAGS`,$e,{transform:B,base:$e}),Xe=Mn(e,`FORBID_CONTENTS`,Ze,{transform:B}),Ne=Mn(e,`FORBID_TAGS`,mt(null),{transform:B}),Pe=Mn(e,`FORBID_ATTR`,mt(null),{transform:B}),Ye=G(e,`USE_PROFILES`)?e.USE_PROFILES&&typeof e.USE_PROFILES==`object`?Ut(e.USE_PROFILES):e.USE_PROFILES:!1,Fe=e.ALLOW_ARIA_ATTR!==!1,Ie=e.ALLOW_DATA_ATTR!==!1,Le=e.ALLOW_UNKNOWN_PROTOCOLS||!1,Re=e.ALLOW_SELF_CLOSE_IN_ATTR!==!1,O=e.SAFE_FOR_TEMPLATES||!1,k=e.SAFE_FOR_XML!==!1,A=e.WHOLE_DOCUMENT||!1,j=e.RETURN_DOM||!1,Ue=e.RETURN_DOM_FRAGMENT||!1,We=e.RETURN_TRUSTED_TYPE||!1,He=e.FORCE_BODY||!1,Ge=e.SANITIZE_DOM!==!1,Ke=e.SANITIZE_NAMED_PROPS||!1,M=e.KEEP_CONTENT!==!1,Je=e.IN_PLACE||!1,Ae=qt(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:mn,R=typeof e.NAMESPACE==`string`?e.NAMESPACE:L,at=Nn(e,`MATHML_TEXT_INTEGRATION_POINTS`,it),st=Nn(e,`HTML_INTEGRATION_POINTS`,ot);let t=Nn(e,`CUSTOM_ELEMENT_HANDLING`,ct);if(E=mt(null),G(t,`tagNameCheck`)&&_t(t.tagNameCheck)&&(E.tagNameCheck=t.tagNameCheck),G(t,`attributeNameCheck`)&&_t(t.attributeNameCheck)&&(E.attributeNameCheck=t.attributeNameCheck),G(t,`allowCustomizedBuiltInElements`)&&typeof t.allowCustomizedBuiltInElements==`boolean`&&(E.allowCustomizedBuiltInElements=t.allowCustomizedBuiltInElements),H(E),O&&(Ie=!1),Ue&&(j=!0),Ye&&((G(e,`ALLOWED_TAGS`)||G(e,`ALLOWED_ATTR`))&&typeof console<`u`&&typeof console.warn==`function`&&console.warn(`DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.`),w=X({},en),T=mt(null),Ye.html===!0&&(X(w,Jt),X(T,tn)),Ye.svg===!0&&(X(w,Yt),X(T,nn),X(T,an)),Ye.svgFilters===!0&&(X(w,Xt),X(T,nn),X(T,an)),Ye.mathMl===!0&&(X(w,Qt),X(T,rn),X(T,an))),D.tagCheck=null,D.attributeCheck=null,G(e,`ADD_TAGS`)&&(typeof e.ADD_TAGS==`function`?D.tagCheck=e.ADD_TAGS:Ct(e.ADD_TAGS)&&(w===je&&(w=Wt(w)),X(w,e.ADD_TAGS,B))),G(e,`ADD_ATTR`)&&(typeof e.ADD_ATTR==`function`?D.attributeCheck=e.ADD_ATTR:Ct(e.ADD_ATTR)&&(T===Me&&(T=Wt(T)),X(T,e.ADD_ATTR,B))),G(e,`ADD_FORBID_CONTENTS`)&&Ct(e.ADD_FORBID_CONTENTS)&&(Xe===Ze&&(Xe=Wt(Xe)),X(Xe,e.ADD_FORBID_CONTENTS,B)),M&&(w[`#text`]=!0),A&&X(w,[`html`,`head`,`body`]),w.table&&(w.tbody=!0,delete Ne.tbody),e.TRUSTED_TYPES_POLICY){if(typeof e.TRUSTED_TYPES_POLICY.createHTML!=`function`)throw q(`TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.`);if(typeof e.TRUSTED_TYPES_POLICY.createScriptURL!=`function`)throw q(`TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.`);let t=b;b=e.TRUSTED_TYPES_POLICY;try{x=fe(``)}catch(e){throw b=t,e}}else e.TRUSTED_TYPES_POLICY===null?(b=void 0,x=``):(b===void 0&&(b=he()),b&&typeof x==`string`&&(x=fe(``)));pt=V(e)},Lt=X({},[...Yt,...Xt,...Zt]),Rt=X({},[...Qt,...$t]),zt=function(e,t,n){return t===L?e===`svg`:t===tt?e===`svg`&&(n===`annotation-xml`||at[n]):!!Lt[e]},Bt=function(e,t,n){return t===L?e===`math`:t===I?e===`math`&&st[n]:!!Rt[e]},Vt=function(e,t,n){return t===I&&!st[n]||t===tt&&!at[n]?!1:!Rt[e]&&(ut[e]||!Lt[e])},J=function(e){let t=se(e),n=W(y(e)),r=g(e),i=R,a=`template`;return r&&v(r)===Q.element&&(i=se(r),a=W(y(r))),nt[t]?t===I?zt(n,i,a):t===tt?Bt(n,i,a):t===L?Vt(n,i,a):dt===`application/xhtml+xml`:!1},Y=function(e){bt(t.removed,{element:e}),Yn(e);try{g(e).removeChild(e)}catch{if(p(e),!g(e))throw q(`a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place`)}},Ht=function(e,t,n){try{ee(e,t)}catch{try{e.removeAttribute(n)}catch{}}},Fn=function(e){zn(e);let t=te(e);t&&U(xt(t),t=>{try{m(e,t)}catch{}}),v(e)===Q.element&&Ln(e,!1)},In=function(e,n,r){if(!r)try{r=n.getAttributeNode(e)}catch{r=null}if(bt(t.removed,{attribute:r||null,from:n}),r)Ht(n,r,e);else try{n.removeAttribute(e)}catch{}if(e===`is`){if(j||Ue)try{Y(n)}catch{}else try{n.setAttribute(e,``)}catch{}}},Ln=function(e,t){let n=re(e);if(n)for(let r=n.length-1;r>=0;--r){let i=n[r],a=i&&i.name;typeof a==`string`&&!(t&&T[B(a)])&&Ht(e,i,a)}},Rn=function(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=[e];for(;r.length>0;){let e=r.pop();if(t(e)===!1)continue;if(n&&v(e)===Q.element){let t=ne(e);sr(t)&&r.push(t)}let i=te(e);if(i)for(let e=i.length-1;e>=0;--e)r.push(i[e])}},zn=function(e){Rn(e,e=>{v(e)===Q.element&&Ln(e,!0)})},Bn=function(e){let t=[];return Rn(e,e=>{t.push(e)},!0),t},Vn=function(e){let t=null;return u&&U(e,e=>{v(e)===Q.element&&B(y(e))===`selectedcontent`&&(t||=new u(()=>void 0),t.observe(e,{childList:!0}))}),t},Hn=function(e){U(e.takeRecords(),e=>{U(e.addedNodes,zn),U(e.removedNodes,zn)}),e.disconnect()},Un=function(e,t){let n=wt();U(Bn(e),e=>{v(e)===Q.element&&Tt(n,e)}),U(t,e=>{v(e)===Q.element&&!Et(n,e)&&Ln(e,!0)})},Wn=function(e,n){let r=!1;return U(t.removed,t=>{t.element&&(r||=t.element===e,zn(t.element))}),Un(e,n),r},Gn=function(e,t){Fn(e),Wn(e,t)},Kn=function(e,t){let n=N,r=null,i=()=>(r||(r=wt(),U(t,e=>{Tt(r,e)})),r);for(let t=0;;t++){let r=Bn(e),a=[e],o=!1;if(U(r,e=>{v(e)===Q.documentFragment?bt(a,e):!o&&!Et(n,e)&&(o=Et(i(),e))}),!o)return;if(t>=8)throw q(`the tree kept changing during in-place sanitization; refusing to return it`);U(a,(t,n)=>{qn(t,n>0,e,i())})}},qn=function(e,t,n,r){let i=$n(e),a;for(;a=i.nextNode();)Et(r,a)&&!Et(N,a)&&(t&&$(C.uponSanitizeShadowNode,a,null),Cr(a,n))},Jn=function(e){if(!N)return;Tt(N,e);let t=kt(P,e);if(t!==void 0){if(t>=8)throw q(`the tree kept changing during in-place sanitization; refusing to return it`);At(P,e,t+1)}},Yn=function(e){N&&(Dt(N,e),kt(P,e)===void 0&&At(P,e,0))},Xn=function(e,t){return k?e===`patchsrc`||e===`for`&&t!==`label`&&t!==`output`:!1},Zn=function(e){k&&Rn(e,e=>{let t=v(e);if(t===Q.processingInstruction||t===Q.comment&&K(bn,e.data)){try{p(e)}catch{}return!1}if(t===Q.element){let t=e,n=B(y(e));try{t.hasAttribute&&t.hasAttribute(`patchsrc`)&&t.removeAttribute(`patchsrc`),t.hasAttribute&&t.hasAttribute(`for`)&&Xn(`for`,n)&&t.removeAttribute(`for`)}catch{}}return!0})},Qn=function(e){let t=null,r=null;if(He)e=`<remove></remove>`+e;else{let t=Mt(e,Tn);r=t&&t[0]}dt===`application/xhtml+xml`&&R===L&&(e=`<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>`+e+`</body></html>`);let i=b?fe(e):e;if(R===L)try{t=new l().parseFromString(i,dt)}catch{}if(!t||!t.documentElement){t=_e.createDocument(R,`template`,null);try{t.documentElement.innerHTML=z?x:i}catch{}}let a=t.body||t.documentElement;return e&&r&&a.insertBefore(n.createTextNode(r),a.childNodes[0]||null),R===L?be.call(t,A?`html`:`body`)[0]:A?t.documentElement:a},$n=function(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=ae?ae(e):e.ownerDocument;return ve.call(n||e,e,(t?0:c.SHOW_ELEMENT)|c.SHOW_COMMENT|c.SHOW_TEXT|c.SHOW_PROCESSING_INSTRUCTION|c.SHOW_CDATA_SECTION,null)},er=function(e){return e=Nt(e,Se,` `),e=Nt(e,Ce,` `),e=Nt(e,we,` `),e},tr=function(e){ir(e);let t=e.querySelectorAll?.call(e,`template`);t&&U(t,e=>{sr(e.content)&&tr(e.content)})},nr=X({},[`caption`,`colgroup`,`col`,`thead`,`tbody`,`tfoot`,`tr`,`td`,`th`,`style`,`script`,`template`]),rr=function(e){if(dt===`application/xhtml+xml`)return;let t=e.querySelectorAll?.call(e,`table,tbody,thead,tfoot,tr,colgroup`);t&&t.length!==0&&U(t,t=>{U(xt(te(t)),n=>{let r=v(n);if(!(r===Q.text?K(un,n.data):r===Q.element&&!nr[W(y(n))]))return;let i=t;for(;i&&W(y(i))!==`table`;)i=i===e?null:g(i);let a=i&&i!==e?g(i):null;if(a)try{a.insertBefore(n,i)}catch{}})})},ir=function(e){rr(e),e.normalize();let t=$n(e,!0),n=null,r=t.nextNode();for(;r;){let e=r.data;if(K(dn,e)&&(e=Nt(e,dn,``),r.data=e),K(ln,e)&&(e=er(e),r.data=e),e&&v(r)===Q.text){if(n){let t=n.data;K(ln,t[t.length-1]+e[0])&&(n.data=er(t+e[0]))}n=r}r=t.nextNode()}},ar=function(e){let t=_?_(e):null;return typeof t!=`string`||B(t)!==`form`?!1:typeof e.nodeName!=`string`||typeof e.textContent!=`string`||typeof e.removeChild!=`function`||e.attributes!==re(e)||typeof e.removeAttribute!=`function`||typeof e.removeAttributeNode!=`function`||typeof e.getAttributeNode!=`function`||typeof e.setAttribute!=`function`||typeof e.namespaceURI!=`string`||typeof e.insertBefore!=`function`||typeof e.hasChildNodes!=`function`||e.nodeType!==ie(e)||e.childNodes!==te(e)},or=function(e){if(!ie||typeof e!=`object`||!e)return null;try{let t=ie(e);return typeof t==`number`?t:null}catch{return null}},sr=function(e){return or(e)===Q.documentFragment},cr=function(e){return or(e)!==null};function $(e,n,r){e.length!==0&&U(e,e=>{e.call(t,n,r,pt)})}let lr=function(e,t){let n=!!On[t],r=!!En[t];return!n&&!r&&!Dn[t]||se(e)!==L?!1:n?e.hasChildNodes():cr(e.firstElementChild)?!0:r&&typeof e.textContent==`string`&&K(yn,e.textContent)},ur=function(e,t,n,r){return!!(k&&n===Q.element&&(t!==`body`||g(e)!==r)&&e.hasChildNodes()&&!cr(e.firstElementChild)&&K(yn,e.textContent)&&K(yn,e.innerHTML)||k&&n===Q.element&&lr(e,t)||n===Q.processingInstruction||k&&n===Q.comment&&K(xn,e.data))},dr=function(e,t){return e instanceof RegExp?K(e,t):e instanceof Function&&!!e(t,...[...arguments].slice(2))},fr=function(e,t,n){if(!Ne[t]&&vr(t)&&dr(E.tagNameCheck,t))return!1;if(M&&!Xe[t]&&!Xe[W(t)]){let t=g(e),r=te(e);if(r&&t&&e!==n){let n=r.length;for(let i=n-1;i>=0;--i)t.insertBefore(r[i],h(e))}}return Y(e),!0},pr=function(e,t,n,r){return e.length===0?t:t===n||t===r?Wt(t):t},mr=function(e,t){return e===t||g(e)!==null?!1:(Je&&zn(e),Yn(e),!0)},hr=function(e,n){if(Jn(e),$(C.beforeSanitizeElements,e,null),mr(e,n))return!0;if(ar(e))return Y(e),!0;let r=B(y(e)),i=v(e);if(w=pr(C.uponSanitizeElement,w,je,Be),$(C.uponSanitizeElement,e,{tagName:r,allowedTags:w}),mr(e,n))return!0;if(ur(e,r,i,n))return Y(e),!0;if((Ne[r]||!(D.tagCheck instanceof Function&&D.tagCheck(r))&&!w[r])&&fr(e,r,n))return!0;if(i===Q.element&&!J(e)||(r===`noscript`||r===`noembed`||r===`noframes`)&&K(Sn,e.innerHTML))return Y(e),!0;if(O&&i===Q.text){let n=e.textContent,r=er(n);n!==r&&(bt(t.removed,{element:e.cloneNode()}),e.textContent=r)}return $(C.afterSanitizeElements,e,null),mr(e,n)},gr=function(e,t,r){if(Pe[t]||Xn(t,e)||Ge&&(t===`id`||t===`name`)&&(r in n||r in gt))return!1;let i=T[t]||D.attributeCheck instanceof Function&&D.attributeCheck(t,e);if(Ie&&K(Te,t)||Fe&&K(Ee,t))return!0;if(!i)return vr(e)&&dr(E.tagNameCheck,e)&&dr(E.attributeNameCheck,t,e)||t===`is`&&E.allowCustomizedBuiltInElements&&dr(E.tagNameCheck,r);if(F[t])return!0;let a=Nt(r,Oe,``);return K(Ae,a)||(t===`src`||t===`xlink:href`||t===`href`)&&e!==`script`&&Pt(r,`data:`)===0&&Qe[e]||Le&&!K(De,a)?!0:!r},_r=X({},[`annotation-xml`,`color-profile`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`missing-glyph`]),vr=function(e){return!_r[W(e)]&&K(ke,e)},yr=function(e,t,n,r){if(b&&typeof d==`object`&&typeof d.getAttributeType==`function`&&!n)switch(d.getAttributeType(e,t)){case`TrustedHTML`:return fe(r);case`TrustedScriptURL`:return me(r)}return r},br=function(e,t,n,r){try{return n?e.setAttributeNS(n,t,r):e.setAttribute(t,r),!ar(e)||(Y(e),!1)}catch{return In(t,e),!1}},xr=function(e,t){return k&&K(wn,t)?!0:W(e)===`attributename`&&Pt(t,`href`)!==-1},Sr=function(e,n){if($(C.beforeSanitizeAttributes,e,null),mr(e,n))return;let r=ce(e);if(!r||ar(e))return;T=pr(C.uponSanitizeAttribute,T,Me,Ve);let i={attrName:``,attrValue:``,keepAttr:!0,allowedAttributes:T,forceKeepAttr:void 0},a=r.length,o=B(y(e));for(;a--;){let n=r[a];if(!n)continue;let s=n.name,c=n.namespaceURI,l=n.value,u=B(s),d=l,f=s===`value`?d:Ft(d),p=!1;i.attrName=u,i.attrValue=f,i.keepAttr=!0,i.forceKeepAttr=void 0,$(C.uponSanitizeAttribute,e,i),f=i.attrValue,Ke&&(u===`id`||u===`name`)&&Pt(f,qe)!==0&&(In(s,e,n),f=qe+f,p=!0),xr(s,f)?In(s,e,n):i.forceKeepAttr||(i.keepAttr?!Re&&K(Cn,f)?In(s,e,n):(O&&(f=er(f)),gr(o,u,f)?(f=yr(o,u,c,f),f!==d&&br(e,s,c,f)&&p&&yt(t.removed)):In(s,e,n)):In(s,e,n))}$(C.afterSanitizeAttributes,e,null),mr(e,n)},Cr=function(e,t){hr(e,t),Sr(e,t),sr(e.content)&&wr(e.content)},wr=function(e){let t=null,n=$n(e);for($(C.beforeSanitizeShadowDOM,e,null);t=n.nextNode();)if($(C.uponSanitizeShadowNode,t,null),Cr(t,e),v(t)===Q.element){let e=ne(t);sr(e)&&(Tr(e),wr(e))}O&&ir(e),$(C.afterSanitizeShadowDOM,e,null)},Tr=function(e){let t=[{node:e,shadow:null}];for(;t.length>0;){let e=t.pop();if(e.shadow){wr(e.shadow);continue}let n=e.node,r=v(n)===Q.element,i=te(n);if(i)for(let e=i.length-1;e>=0;--e)t.push({node:i[e],shadow:null});if(r){let e=_?_(n):null;if(typeof e==`string`&&B(e)===`template`){let e=n.content;sr(e)&&t.push({node:e,shadow:null})}}if(r){let e=ne(n);sr(e)&&t.push({node:null,shadow:e},{node:e,shadow:null})}}},Er=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=null,a=null,o=null,s=null;if(z=!e,z&&(e=`<!-->`),typeof e!=`string`&&!cr(e)&&(e=Gt(e),typeof e!=`string`))throw q(`dirty is not a string, aborting`);if(!t.isSupported)return e;ze?(w=Be,T=Ve):It(n),ht=pt,t.removed=[];let c=Je&&typeof e!=`string`&&cr(e),l=[],u=N,d=P;if(c){Zn(e),l=Bn(e);let t=y(e);if(typeof t==`string`){let n=B(t);if(!w[n]||Ne[n])throw Gn(e,l),q(`root node is forbidden and cannot be sanitized in-place`)}if(ar(e))throw Gn(e,l),q(`root node is clobbered and cannot be sanitized in-place`);N=wt(),P=Ot()}else if(cr(e)){i=Qn(`<!---->`);let t=i.ownerDocument;a=t.importNode(e,!0);let n=a.nodeType===Q.element&&se(a)===L;n&&t.body&&a.nodeName===`BODY`?(t.documentElement.replaceChild(a,t.body),i=a):n&&a.nodeName===`HTML`?(t.replaceChild(a,t.documentElement),i=a):i.appendChild(a),Tr(i)}else{if(!j&&!O&&!A&&e.indexOf(`<`)===-1)return pe(e);if(i=Qn(e),!i)return j?null:We?x:``}i&&He&&Y(i.firstChild);let f=c?e:i,p=null;try{c&&(p=Vn(l),Tr(e));let t=$n(f);for(;o=t.nextNode();)Cr(o,f);c&&Kn(e,l)}catch(t){throw c&&Gn(e,l),t}finally{p&&Hn(p),N=u,P=d}if(c){if(Wn(e,l))throw q(`a node selected for removal could not be safely returned; refusing to sanitize in place`);return O&&tr(e),e}if(j){if(O&&tr(i),Ue)for(s=ye.call(i.ownerDocument);i.firstChild;)s.appendChild(i.firstChild);else s=i;return(T.shadowroot||T.shadowrootmode)&&(s=xe.call(r,s,!0)),s}O&&ir(i);let m=A?i.outerHTML:i.innerHTML;return A&&w[`!doctype`]&&i.ownerDocument&&i.ownerDocument.doctype&&i.ownerDocument.doctype.name&&K(_n,i.ownerDocument.doctype.name)&&(m=`<!DOCTYPE `+i.ownerDocument.doctype.name+`>
`+m),pe(m)};return t.sanitize=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=ht,i=w,a=T,o=t.removed;ht=null;try{return Er(e,n)}finally{ht=r,r&&(ze||It(r),w=i,T=a,t.removed=o)}},t.setConfig=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};It(e),ze=!0,Be=w,Ve=T},t.clearConfig=function(){pt=null,ze=!1,Be=null,Ve=null,b=le,x=``},t.isValidAttribute=function(e,t,n){pt||It({});let r=B(e),i=B(t);return typeof n==`string`&&(xr(t,n)||!Re&&K(Cn,n))?!1:gr(r,i,n)},t.addHook=function(e,t){typeof t==`function`&&G(C,e)&&bt(C[e],t)},t.removeHook=function(e,t){if(G(C,e)){if(t!==void 0){let n=vt(C[e],t);return n===-1?void 0:St(C[e],n,1)[0]}return yt(C[e])}},t.removeHooks=function(e){G(C,e)&&(C[e]=[])},t.removeAllHooks=function(){C=jn()},t}var Fn=Pn(),In=`# ALL POWER — The People's Streets\r
\r
# 美国篇完整叙事任务与人物设定 V5.0\r
\r
> © 2026 Pannic17。保留所有权利。原创剧情、人物设定、对白、任务及分支未经书面授权不得复制、改编或再发布；法定例外与平台权限见项目 LICENSE。公开展示不代表授权复用。\r
\r
> 整理日期：2026-12-07。依据原对话最后一版 V5.0、用户补齐的尾声与历史索引，以及最新 Robert 与 Simone 固定设定整理。本文是架空游戏叙事设定，不是历史纪实。\r
\r
## 目录\r
\r
- [版本基准与不可改写设定](#fixed)\r
- [故事概述与篇章叙事](#overview)\r
- [完整人物与职务体系](#characters)\r
- [反派群像与O'Connor背叛线](#antagonists)\r
- [领导权更迭](#leadership)\r
- [64个主线任务](#missions)\r
- [M63的21个终章分支](#routes)\r
- [8个尾声候选](#epilogues)\r
- [历史事件完整索引](#history)\r
- [人物关系与权力边界](#relations)\r
- [反派收束与人物任务归属](#closures)\r
- [规模汇总与待定事项](#scale)\r
- [史实核对来源](#sources)\r
- [前序讨论与基础文档](#conversation-foundations)\r
- [游戏资源与机制提案](#resource-systems)\r
- [逐任务完整剧情扩写](#expanded-narrative)\r
- [不同故事线](#storyline-paths)\r
\r
\r
<a id="fixed"></a>\r
\r
## 1. 版本基准与不可改写设定\r
\r
1. 故事发生于1963—1972年的虚构美国工业港口城市New Carthage（新迦太基），所在州正式定名为State of Columbia（哥伦比亚州），为架空州。\r
\r
2. Simone Carter是非裔美国跨性别女性；1963年21岁，已经完成社会性别转换。她是行动与建设的推动者，不是取代Trey的最高精神领袖，所有结局必然存活。\r
\r
3. Robert Shaw在Two Lines之后淡出核心但留在New Carthage；Trey死后第二次接管领导权，主持最后革命，组织覆灭后才去好莱坞发展编剧事业。\r
\r
4. Trey入狱后，Ed与Simone共同参与袭击警察局。Ed出逃古巴引发Blackwood轰炸。灾后Robert、Franklin、Evelyn组成领导三角，Simone另接手Ed的地下势力。Trey获释→访华→归来驱逐海外的Ed→Robert被捕及获释→Two Lines→Robert淡出核心→Trey死亡→Robert第二次接管→最终革命→组织覆灭→Fade Out。\r
\r
5. Franklin与Trey均死亡；Ed被驱逐；统一的PLP在所有路线最终覆灭。革命高点、覆灭方式、制度遗产与Simone的法律及社会身份可变。\r
\r
6. Audrey是独立政治盟友；Vivian是医学调查线的真正主角，医疗与调查自主性不从属于Simone或PLP。\r
\r
7. O'Connor从M03建立长期信任，Franklin遇害后仍留在党内，M56才被揭穿；不能用其背叛解释所有党内矛盾。\r
\r
8. 主线共64个，M63进入五条互斥的革命高点路线（共21个候选分支），再汇入M64。E01固定，E02—E07按人物处境组合或择一，E08回到革命之后的城市。\r
\r
9. 所有游戏人物均为虚构人物或综合改编人物；真实原型、真实职务及真实事件另行展示。历史关联不证明游戏中的阴谋、犯罪或责任是史实。\r
\r
10. 整个故事以黑豹党的历史、少数族裔遭受的压迫与反抗斗争，以及20世纪60—70年代美国历史事件为改编基础。人物思想、组织行动、政治制度、社会关系、科技与日常生活须符合当时的历史背景。允许为戏剧性压缩年代、合成人物及夸张演绎，但冲突规模、权力运作、社会动员和行动后果应保持现实依据与可信因果，不能过度脱离时代条件；超出史实的情节须明确标注为虚构或架空改编。\r
\r
**统计口径：93个候选任务记录＝64主线＋21分支＋8尾声。单次游玩不会经历全部93个。五条终章路线互斥，个人法律处境与社会身份尾声不完全互斥。**\r
\r
游戏人物的历史原型仅用于内部开发参考。PLP的党内职务、三任总统与Black Winter的具体关系、医学项目掩盖、Bellandi家族秘密交易等均须按虚构设定阅读。New Carthage融合奥克兰、芝加哥、巴尔的摩与旧金山的特征，不能反向当作某一座真实城市的完整历史。\r
\r
\r
<a id="overview"></a>\r
\r
## 2. 故事概述与篇章叙事\r
\r
Simone Carter依靠夜生活行业、街头帮派和地下经济生存。妹妹Vivian的大学入学事件，让她第一次直面制度性权力。Marcus K的思想与死亡、Velvet District的互助实践以及Trey和Robert的组织邀请，推动她从个人忠诚走向集体政治。\r
\r
黑豹解放党从自卫和十点纲领起步，以早餐、诊所、住房和合作社建立群众基础。Trey的精神权威使Robert、Franklin、Ed暂时合作；他的入狱则使行政、财政、群众声望与行动力量之间的矛盾公开化。\r
\r
Ed与Simone共同参与警察局袭击。Ed出逃古巴成为Blackwood联邦轰炸的导火索。灾后Evelyn Brooks与Robert、Franklin共同领导，Simone则接手Ed的犯罪和地下势力。Trey归来后重建共同体；医学真相与反情报档案曝光又将家庭、学术、工会、地方资本和联邦权力卷入同一危机。Trey死后，Robert带领组织走完最后革命。玩家改变革命的高度和留下的制度，却不能阻止统一组织覆灭。\r
\r
### 序章 — The Schoolhouse Door / 校门之前（1963）\r
\r
联邦介入让 Vivian 获得入学机会。Simone 第一次看到街头力量与制度权力之间的差距；总统遇刺又使民权改革的未来蒙上阴影。\r
\r
### 第一幕 — The Streets / 街头岁月（1965—1966）\r
\r
Simone 与 O'Connor 建立街头友谊，并与 Clarence 的独立黑人社区服务网络展开合作，逐步认识它与 Bellandi 家族的政治及商业联系。女工代表Evelyn Brooks为夜班工人追回欠薪，也让Simone认识了Velvet的互助网络。Marcus K 的思想与死亡促成政治启蒙；她在 Velvet District 建立互助住所，开始把个人财富转化为共同生存的保障。\r
\r
### 第二幕 — The Golden Age / 黄金时代（1966—1967）\r
\r
Trey、Robert、Franklin、Ed 形成四方合作，Simone 在各部门之间推动行动与社区建设。Evelyn把互助住所的住户会议带进纲领讨论。早餐、医疗和住房让革命拥有具体生活内容；Trey 入狱打破平衡，Robert 第一次接管最高领导权。\r
\r
### 第三幕 — The Empty Throne / 空缺的王座（1967—1969）\r
\r
Trey入狱后，Robert接管党务，Franklin和Ed各有拥护者。Kingwood遇刺后的动荡中，Simone与Ed共同参与袭击警察局。司法调查迫使Ed出逃古巴，Black Winter借追查他的国内联系推动联邦轰炸。Vivian追查医学项目，Leon回到家乡。Blackwood在第一次繁荣后沦为废墟。\r
\r
### 第四幕 — The Dark Age / 黑暗时代（1969—1970）\r
\r
Blackwood轰炸后，Evelyn接替Ed，与Robert、Franklin组成新的领导三角。Simone接手Ed的地下势力。Franklin组织跨社区联盟后遇害，错误指控酿成党内命案，Robert遭到追诉。Evelyn主持公开事务，Simone手里的钱能让厨房开门，也让街坊不敢进门。\r
\r
### 第五幕 — The Return / 领袖归来（1970—1971）\r
\r
Trey 获释后访华，归来后与流亡古巴的Ed公开决裂，将他驱逐出党。Simone必须向居民交代自己接手的生意。Robert 此后再度被捕并获释，其选举与改革路线在 Two Lines 中被否决。他淡出核心、整理党史并开始写作，但仍留在 New Carthage，为终章的第二次接管保留人物基础。\r
\r
### 第六幕 — The Second Commonwealth / 第二共同体（1971—1972）\r
\r
第二共同体把合作经济、住房与医疗带到全城。Evelyn让早年互助住所的争论重新回到大会，争取女性与性少数的实际表决权。Vivian揭露医学丑闻，Simone查明O'Connor的身份。Black Winter档案让警察局遇袭案与Blackwood轰炸的因果关系浮出水面。\r
\r
### 第七幕 — All Power / 最后的革命（1972）\r
\r
Trey 死于街头犯罪相关事件，Robert 在葬礼后第二次接掌领导权。Leon 的老兵营地遭清除，引爆全城危机。M63 分流至五种革命高点，随后汇入 M64：统一的黑豹解放党最终覆灭。\r
\r
### 尾声 — The Last Survivor / 最后的幸存者\r
\r
Robert完成最后责任后离城写作。Simone在所有路线存活，法律身份与社会位置根据此前发展变化。革命组织的消失并不抹去社区制度；合作社、居民委员会、新政治组织以及重回街头的旧成员，共同构成革命之后的New Carthage。\r
\r
\r
<a id="characters"></a>\r
\r
## 3. 完整人物与职务体系\r
\r
下表的职务全部是**游戏设定**。原型姓名不是游戏中的真实历史人物出场，也不表示其真实职务、犯罪、言论或命运与角色一致。\r
\r
### 黑豹解放党及盟友\r
\r
| ID | 游戏人物 | 历史原型 / 灵感 | 游戏职务或公共身份 | 主要职责 |\r
|---|---|---|---|---|\r
| C01 | Trey Maxwell | Huey Newton | Supreme Chairman，最高主席 | 详见下方核心人物弧光 |\r
| C02 | Robert Shaw | Bobby Seale | Executive Chairman，执行主席 | 行政、党务、人事、组织纪律 |\r
| C03 | Franklin Humphrey | Fred Hampton | Minister of Community Affairs and Finance，社区事务与财政部长 | 详见下方核心人物弧光 |\r
| C04 | Ed Crawford | Eldridge Cleaver | Minister of Defense，国防部长 | 详见下方核心人物弧光 |\r
| C05 | Simone Carter | 原创 | Minister of Field Operations，行动事务部长 | 社区建设、跨部门协调、灾后接手地下势力 |\r
| C06 | William O'Connor | William O'Neal | Chief of Security，安全事务主管 | 详见下方核心人物弧光 |\r
| C07 | Daniel Hollis | David Hilliard | Chief of Staff，参谋长 | 中央委员会日常事务 |\r
| C08 | Katherine Crawford | Kathleen Cleaver | Minister of Information，新闻部长 | 党报、媒体与政治宣传 |\r
| C09 | Evelyn Hayes | Ericka Huggins | Minister of Education，教育部长 | 社区教育、妇女组织 |\r
| C10 | Evelyn Brooks | Elaine Brown | 文化事务主任、中央领导成员 | 女性与性少数权益、灾后政治联络 |\r
| C11 | Bernard Coleman | Bunchy Carter | West End Chapter Chairman，西区分部主席 | 街头帮派转型 |\r
| C12 | Billy Hudson | Bobby Hutton | 青年党员 | 早期组织成员 |\r
| C13 | Audrey Dawson | Angela Davis | 大学教师、独立政治盟友 | 详见下方核心人物弧光 |\r
\r
### 家庭与社会运动\r
\r
| ID | 游戏人物 | 历史原型 / 灵感 | 游戏职务或公共身份 | 主要职责 |\r
|---|---|---|---|---|\r
| C14 | Vivian Carter | 原创，部分致敬Vivian Malone | 大学生、公共卫生研究助理，后成为研究人员 | 详见下方核心人物弧光 |\r
| C15 | Isaiah Walker | 梅毒实验受害者的综合原型 | 退休汽车修理工 | 详见下方核心人物弧光 |\r
| C16 | Leon Brooks | 原创，综合越战老兵经历 | 越战退伍军人、老兵互助组织负责人 | 详见下方核心人物弧光 |\r
| C17 | Marcus K | Malcolm X | 黑人政治思想家、独立运动领袖 | 待剧本深化 |\r
| C18 | Michael Kingwood | Martin Luther King Jr. | 牧师、民权运动领袖 | 待剧本深化 |\r
| C19 | Sterling Caldwell | Stokely Carmichael | 黑人学生运动领导人 | 待剧本深化 |\r
| C20 | James Beaumont | James Baldwin | 作家、公共知识分子 | 待剧本深化 |\r
| C21 | Martha Jackson | Marsha P. Johnson | 性少数解放运动组织者 | 待剧本深化 |\r
| C22 | Sofia Ramírez | Sylvia Rivera | 街头互助组织领导人 | 待剧本深化 |\r
| C23 | José Mendoza | José Jiménez | 拉丁裔社区组织领导人 | 待剧本深化 |\r
| C24 | Walter Freeman | William Fesperman | 白人工人社区组织领导人 | 待剧本深化 |\r
\r
### 总统与联邦政府\r
\r
| ID | 游戏人物 | 历史原型 / 灵感 | 游戏职务或公共身份 | 主要职责 |\r
|---|---|---|---|---|\r
| C25 | Jonathan F. Kessler | John F. Kennedy | 美国第35任总统 | 详见下方核心人物弧光 |\r
| C26 | Lawrence B. Jefferson | Lyndon B. Johnson | 美国第36任总统 | 详见下方核心人物弧光 |\r
| C27 | Richard Noland | Richard Nixon | 美国第37任总统 | 详见下方核心人物弧光 |\r
| C28 | Robert F. Kessler | Robert F. Kennedy | 联邦司法部长、后任参议员 | 民权改革、总统竞选、1968年遇刺 |\r
| C32 | Gen. Douglas Mercer | 综合虚构 | 联邦军队高级指挥官 | 最严重终章中的军事干预负责人 |\r
\r
### FBI\r
\r
| ID | 游戏人物 | 历史原型 / 灵感 | 游戏职务或公共身份 | 主要职责 |\r
|---|---|---|---|---|\r
| C29 | J. Edward Harrod | J. Edgar Hoover | FBI局长 | 详见下方核心人物弧光 |\r
| C30 | Richard Hale | 原创，融合FBI反情报官员特征 | FBI地方办事处负责人 | 详见下方核心人物弧光 |\r
| C31 | Raymond Mitchell | Roy Mitchell | FBI特别探员 | O'Connor的直接联系人 |\r
\r
### 州政府、国民警卫队与地方司法\r
\r
| ID | 游戏人物 | 历史原型 / 灵感 | 游戏职务或公共身份 | 主要职责 |\r
|---|---|---|---|---|\r
| C33 | George Whitmore | George Wallace | 1963—1967年州长，种族隔离主义政治家 | 详见下方核心人物弧光 |\r
| C34 | Jame R. Rhode | James Rhodes，部分融合Ronald Reagan | 1967年起州长，强硬治安政策推动者 | 待剧本深化 |\r
| C35 | Maj. Gen. Charles R. Hargrove | 综合虚构的国民警卫队高级军官 | 州国民警卫队司令、州军务长官 | 详见下方核心人物弧光 |\r
| C37 | Edward Harrington | Edward Hanrahan | 地方检察官 | 详见下方核心人物弧光 |\r
| C38 | Victor Langford | 综合虚构 | 州检察长 | 待剧本深化 |\r
| C39 | Judge Harold Lindberg | 综合虚构 | 州法院法官 | 待剧本深化 |\r
\r
### 医疗与学术机构\r
\r
| ID | 游戏人物 | 历史原型 / 灵感 | 游戏职务或公共身份 | 主要职责 |\r
|---|---|---|---|---|\r
| C40 | Dr. John Caldwell | John Charles Cutler及其他研究负责人 | 联邦公共卫生研究项目负责人 | 详见下方核心人物弧光 |\r
| C41 | Dr. Raymond Voss | Raymond Vonderlehr等早期研究者 | 医疗实验早期负责人、资深公共卫生官员 | 待剧本深化 |\r
| C42 | Dr. William Bradford | William Brown及公共卫生行政官员 | 联邦传染病研究部门主管 | 待剧本深化 |\r
| C43 | Nurse Evelyn Reed | 综合实验执行人员的经历 | 长期参与研究的项目护士 | 待剧本深化 |\r
| C44 | Peter Whitman | Peter Buxtun | 公共卫生调查员、内部举报人 | 待剧本深化 |\r
| C45 | Jane Harlow | Jean Heller | 独立调查记者 | 待剧本深化 |\r
| C46 | Professor Samuel Bennett | 原创 | New Carthage州立大学公共卫生教授 | 待剧本深化 |\r
| C47 | Dr. Helen Morris | 原创 | 独立医生、黑豹党社区诊所医学负责人 | 待剧本深化 |\r
\r
### Bellandi 家族与资本\r
\r
| ID | 游戏人物 | 历史原型 / 灵感 | 游戏职务或公共身份 | 主要职责 |\r
|---|---|---|---|---|\r
| C48 | Anthony Bellandi Sr. | Thomas D'Alesandro Jr. | 前市长、家族政治机器奠基者 | 待剧本深化 |\r
| C49 | Anthony Bellandi Jr. | Thomas D'Alesandro III | New Carthage市长 | 待剧本深化 |\r
| C50 | Elizabeth Bellandi | Nancy Pelosi | 地方政党组织者、政治活动家 | 待剧本深化 |\r
| C51 | Vincent Bellandi | 原创 | 地产及建筑企业负责人 | 待剧本深化 |\r
| C52 | Frank Bellandi | 原创 | 港口商业与工会事务协调者 | 待剧本深化 |\r
| C53 | Charles Whitaker | 综合虚构 | 军工企业集团董事长 | 待剧本深化 |\r
| C54 | Arthur Ramsfield | 综合虚构 | 地方银行及地产投资集团负责人 | 待剧本深化 |\r
\r
### 核心人物弧光\r
\r
#### Simone Carter\r
\r
非裔美国跨性别女性，1963年21岁，已完成社会性别转换。由街头帮派成员成长为行动事务部长；不是最高领袖，所有路线必然存活。Vivian的姐姐，Leon的童年好友。\r
\r
#### Robert Shaw\r
\r
联合创始人、执行主席。两次接管：Trey入狱后的第一次领导；Trey死后的最后领导。Two Lines后淡出核心但留在城中。组织覆灭后赴好莱坞做电影编剧，此为固定虚构归宿。\r
\r
#### Trey Maxwell\r
\r
创始人、最高主席与精神象征。入狱打破四方平衡，重返领导层后驱逐Ed并重建共同体。M59死于街头犯罪相关事件；不能将其死亡默认归因于Hale。\r
\r
#### Franklin Humphrey\r
\r
负责公共财政、社区建设与群众联盟。其声望也形成对Robert的权力压力；Blackwood灾后建设及UPF是政治高点，M38遇害。\r
\r
#### Ed Crawford\r
\r
国防部长，掌握街头与地下势力。与Simone参与袭击警察局后受司法调查，M32出逃古巴，成为Blackwood轰炸的直接诱因。失去国内权力后仍有党籍，M49被驱逐。\r
\r
#### Evelyn Brooks\r
\r
从女工讨薪和性少数互助住所走进政治。Blackwood轰炸后接替Ed，与Robert、Franklin共同领导，负责权益、文化与政治联络。她早在M04就为女工追讨欠薪，M10与Simone一起支持Velvet的性少数住户。M54时，她拿出建党之初被搁置的代表资格提案。\r
\r
#### William O'Connor\r
\r
公开身份为安全事务主管，秘密身份为FBI有偿线人，直接联系人为Raymond Mitchell。从M03建立信任，Franklin遇害后仍留在党内，直到M56才被揭穿。\r
\r
#### Audrey Dawson\r
\r
大学教师、独立社会主义政治盟友，与Trey及Robert保持长期密切的政治合作，与Vivian在大学中形成师友联系。保有独立组织与思想立场，不属于PLP中央委员会。\r
\r
她与Trey保持长期思想交流，与Robert密切合作处理司法责任和组织路线；与Vivian的大学师友联系贯穿医疗志愿、研究伦理及校园声援。详细场景为依据本次关系定稿补全的剧情草案。\r
\r
#### Vivian Carter\r
\r
Simone的妹妹，大学生→公共卫生研究助理→独立研究者。医学调查线的真正主角，坚持患者权利与医疗体系独立性。\r
\r
#### Isaiah Walker\r
\r
家庭老友、退休汽车修理工，早年曾为农业工人。实验受害者的综合虚构人物；最终应以有主体性的证人出现。\r
\r
#### Leon Brooks\r
\r
Simone童年好友。参军、返乡、组织老兵互助，最终在M62带领老兵运动，与群众联盟汇合。\r
\r
#### Richard Hale\r
\r
FBI地方办事处负责人，Black Winter在New Carthage的主要协调执行者。并非州长、军队、医学机构及所有资本的共同上级；最终命运可变。\r
\r
#### Dr. John Caldwell\r
\r
综合多名研究者经历的虚构反派。以科研价值为剥夺患者权利辩护；与Hale的掩盖合作形成于调查威胁出现后。主要对抗为证词、伦理调查和司法追责。\r
\r
#### Maj. Gen. Charles R. Hargrove\r
\r
州国民警卫队司令、州军务长官。种族偏见与军事治安观为原创设定，参与大学、Blackwood、校园枪击及终章危机，不代表全体士兵。\r
\r
#### George Whitmore\r
\r
种族隔离主义州长，后成为全国性政治人物。序章阻拦入学失败，1968年参与竞选，可能继续活跃于政坛。\r
\r
#### Edward Harrington\r
\r
地方检察官，将真实刑事案件与政治性追诉混合。Robert与Audrey司法线的重要对手，不能把党内所有犯罪都写成伪造。\r
\r
#### J. Edward Harrod\r
\r
FBI局长，Black Winter的联邦支持者。跨总统任期发挥影响，通过文件、会议和听证出场；游戏命运不自动套用历史原型。\r
\r
#### Jonathan F. Kessler\r
\r
美国第35任总统。支持序章大学废除隔离，1963年遇刺。不是反派。\r
\r
#### Lawrence B. Jefferson\r
\r
美国第36任总统。民权改革、反贫困政策与越战升级构成其矛盾定位。\r
\r
#### Richard Noland\r
\r
美国第37任总统，1968年胜选、1969年就任。最高烈度路线发表讲话并代表联邦行政干预；对Black Winter的知情程度尚未确定。\r
\r
### 三届总统的叙事作用\r
\r
Kessler通过大学平权与遇刺进入序章；Jefferson以民权改革、反贫困政策和越战升级贯穿前中期；Noland从1968年选举进入后期，在1969年就任，最高烈度路线中直接发表全国讲话。三人通过电视、广播、党报、地方访问和政策变化影响生活，不能写成十年不变的同一种联邦意志。\r
\r
### 职务与历史原型的区别\r
\r
真实黑豹党的早期Newton与Seale职务不能用游戏的“最高主席 / 执行主席”直接替代；Hampton的分部领导经历被扩写为全党社区事务与财政部长。Audrey不属于党中央，Helen Morris保持医疗专业性。Harold Lindberg是法官，Douglas Mercer是联邦军队高级指挥官，二者不可混淆。John Caldwell是医生，Sterling Caldwell是学生运动人物，不能因同姓合并。\r
\r
\r
### FBI与警察中的独立机构\r
\r
Brennan、Donnelly及Ellis归NCPD；Kincaid归县警；Vance归州警。FBI原有人物单列，不是这些警务机构的统一上级。\r
\r
| ID | 游戏人物 | 历史参照 | 游戏职务 | 人物主题 |\r
|---|---|---|---|---|\r
| C36 | Thomas K. Brennan | 原创综合虚构警务人物，无单一历史原型 | NCPD局长，负责新迦太基全市警务 | 专业化、机构声誉与公共监督。身世与具体行为为用户确认的游戏设定；结局依路线变化。 |\r
| C55 | Nathaniel 'Nate' Ellis | 原创综合虚构警务人物，无单一历史原型 | NCPD西区分局巡警，后期可晋升警佐 | 警徽、社区与自己签过的报告。身世与具体行为为用户确认的游戏设定；结局依路线变化。 |\r
| C56 | Capt. Patrick Donnelly | 原创综合虚构警务人物，无单一历史原型 | NCPD西区分局长，警衔上尉 | 熟人、人情与选择性执法。身世与具体行为为用户确认的游戏设定；结局依路线变化。 |\r
| C57 | Sheriff Calvin D. Kincaid | 原创综合虚构警务人物，无单一历史原型 | 新迦太基所在县的民选县警长，县名未定 | 县域选票与拘留设施之外的等待。身世与具体行为为用户确认的游戏设定；结局依路线变化。 |\r
| C58 | Supt. Russell V. Vance | 原创综合虚构警务人物，无单一历史原型 | 哥伦比亚州警总监，上校警衔 | 把政治判断写成执行程序。身世与具体行为为用户确认的游戏设定；结局依路线变化。 |\r
\r
### 3.1 警务人物与机构归属（2026-12-08确认）\r
\r
FBI、NCPD、县警与州警分别为独立势力。西区分局隶属NCPD；州国民警卫队继续属于州武装。该次警务扩写新增4位角色；本版随Clarence加入，人物总数59；完整身世与各阶段剧情见docs/Police_Characters.md及人物档案。\r
\r
#### Nathaniel 'Nate' Ellis / C55\r
\r
**职务：** NCPD西区分局巡警，后期可晋升警佐\r
\r
Ellis于1932年出生，1963年31岁，在西区长大。父亲是港口工人，母亲替旅馆洗衣。他既见过帮派向商户收钱，也见过警察在工人聚集时挥舞警棍；居民对犯罪与警务的双重恐惧，构成他理解保护的起点。\r
\r
他在朝鲜战争期间服役，退伍后于1955年加入NCPD。稳定工资让他能够养家，制服使他相信自己终于拥有介入不公的资格。警队却长期把他安排在黑人街区处理棘手纠纷，晋升机会有限。上级需要他同居民说话，却很少愿意听居民真正抱怨什么。\r
\r
M03中，他处理娱乐场所附近的伤人报案，要求Simone让受害者自己决定是否报案。两人熟悉彼此，却始终争论私人保护和公共权利的区别。他早期对夜总会与性少数互助住所也有偏见，长期接触才让他逐渐把具体的人与分局里的标签分开。\r
\r
M14的公开监督让他感到被羞辱，回到分局又遭白人同事嘲笑。他逐渐理解PLP的批评不只针对个人，但仍参与一次缺乏充分依据的拘留，并签下迎合上级的报告。Donnelly给予的照顾，以保持沉默为条件。\r
\r
Franklin愿意与他讨论早餐点、儿童安全与居民投诉，两人因此建立有限尊重，但并未消除对警察进入社区项目的分歧。M40后，Ellis帮助遇害党员的家属报案；M43中，他继续调查Simone手下侵害居民的案件，拒绝让革命语言取消受害者求助的资格。\r
\r
M58中，他提供亲历的执法记录，也承认早年的虚假报告。基层证词只能证明具体事件和命令，不能由他揭开整个Black Winter；O'Connor仍在M56才被实证揭穿。作证可能使Ellis被停职、排斥或失去职业，而不自动免除他的责任。\r
\r
终局可留任参与有限改革，或在作证后离开警队。即使进入人民政府路线，他也不会因为帮助Simone就直接成为新局长。他最终需要面对的，是自己愿意在真实记录上留下怎样的名字。\r
\r
#### Capt. Patrick Donnelly / C56\r
\r
**职务：** NCPD西区分局长，警衔上尉\r
\r
Donnelly于1918年出生，1963年45岁，出身西区爱尔兰裔工人家庭，父亲在城市运输系统工作。他经历大萧条、参加二战，战后回到NCPD，凭熟悉街区和处理冲突的能力升迁，1962年接管西区分局。\r
\r
他记得商户父母的名字，知道哪些酒馆能够调解纠纷，也知道哪些生意背后站着Bellandi关系。他确实帮助过居民，因此认为自己比市政厅改革者更懂西区；这种经验又被他用来要求居民依赖自己。\r
\r
他接受娱乐场所经营者的利益输送，允许部分犯罪在不闹出大事的条件下继续。没有关系、交不起钱或不愿服从的人，却可能突然受到严格执法。Brennan需要他维持稳定，也担心这些地方关系成为全局丑闻。\r
\r
M03中，他与Simone确认各自能够约束哪些街头关系；M14中，PLP公开记录警察行为，居民集体投诉，使后室协议失效。他要求Simone以过去得到的空间换取合作，而她已不能替所有居民撤回要求。\r
\r
M27城市动荡期间，他扩大搜查与拘留，把损坏商铺、抗议和普通围观混在一起处理，并要求下属统一报告。M42中，他又与Simone接管的团伙形成新的容忍关系，对部分地下活动选择性放任。\r
\r
M43中，一名受害商户既不敢得罪Simone的手下，也不相信分局。M58把投诉、账目和旧报告并列后，Donnelly无法再把每件事解释为孤立误会。Ellis作证使两人的上下级关系彻底破裂。\r
\r
结局可被撤职调查、以退休换取政治止损，或在问责失败的路线中继续保有地方影响。他不被固定为必须通过战斗消灭的敌人；居民摆脱私人警务关系的过程比一场胜负更长。\r
\r
#### Sheriff Calvin D. Kincaid / C57\r
\r
**职务：** 新迦太基所在县的民选县警长，县名未定\r
\r
Kincaid于1911年出生，1963年52岁，来自城外小镇，家族经营过农场与运输生意。他先任副警长，后凭地方保守派、商人与部分教会支持当选县警长；所在县的名称尚未定稿。\r
\r
支持者认为他亲近普通人：会出席葬礼、帮助熟人的孩子找工作，也能够协调县中事务。这种亲近有边界。城市黑人组织、外来学生和反战团体常被他描述为破坏本地生活的人。\r
\r
本作县警负责县辖非市区警务、县拘留设施、法院勤务与押送；这是一套明确的游戏机构安排，不代表全美各县在当时拥有完全一致的职能。Kincaid不是NCPD上级，也不能由市长简单撤职。\r
\r
M03往返县辖地区的经历，使Simone发现市内的熟人关系到了县界便不再可靠。Kincaid把她视为地下生意向外扩张的代表，县域道路和基层勤务从此进入街头故事的视野。\r
\r
M41及M50的司法线增加县拘留设施、家属等待与投诉场景，具体收押安排仍随案件程序深化。他不能决定法庭判决，却能够影响被羁押者和家属每日承受的待遇；不能将这些场景写成已经定案的完整司法程序。\r
\r
M58中，县警保存的押送、接触与协作记录进入调查。他声称只是依照手续办事，下属却发现他准备让执行者承担全部责任。M62又有本县老兵参与营地运动，他难以把所有人都称为外来煽动者，仍支持清场并把责任归给城市激进组织。\r
\r
结局可连任、败选，或在拘留设施与滥权调查中受到追责。其政治命运与县域社会变化联系，不因新迦太基市政权力更替就自动结束。\r
\r
#### Supt. Russell V. Vance / C58\r
\r
**职务：** 哥伦比亚州警总监，上校警衔\r
\r
Vance于1916年出生，1963年47岁，来自哥伦比亚州内的铁路城镇。早年从事公路执法，因组织能力与服从性进入指挥层，认为地方警察容易陷入城市人情，州警应当专业、统一并能迅速调动。\r
\r
他重视训练与书面手续，也相信国家能够以强制手段结束社会动荡。他较少公开发表种族主义言论，更常谈道路通行、公共安全和恢复秩序；对特定群体的偏见却进入风险分类、增援决定和情报报告。\r
\r
M15中，他承担州级警务增援和现场秩序，将政治诉求逐步压缩为可管理的风险。M34和M45中，他负责州警部署、道路控制及机构联络；国民警卫队军事指挥仍属于Hargrove。\r
\r
事后争议集中于州警何时得知现场恶化、怎样处理伤者通行、哪些警告未进入公开报告。他不能指挥所有机构，却必须回答自己掌握的信息和决定。Hargrove认为他迟疑，他则认为军队缺少处理平民现场的经验。\r
\r
他与Rhode合作，却担忧州长为了政治宣传提出无法执行的要求；与Brennan争夺危机指挥和责任归属；同Hale交换部分情报，又保护州警自己的记录与机构地位。合作不形成由FBI统领的统一命令链。\r
\r
M58公开材料使所谓纯技术措施显露政治判断，他保存的文件既能证明别人责任，也会指向自己。M62中，他参与营地清除及州级增援；R4中执行州政府与市政改革冲突下的警务措施，R5中与Hargrove、Mercer分别承担警务、州武装和联邦军事职责。\r
\r
结局可受到听证和停职调查、成为州政府的政治替罪者，或在机构调整后继续任职。某次拒绝更严重命令不能自动抵消此前行为，全部行动仍须按证据分清。\r
\r
#### Thomas K. Brennan / C36\r
\r
**职务：** NCPD局长，负责新迦太基全市警务\r
\r
Brennan于1910年出生，1963年53岁，来自城市下层中产家庭，从巡警、刑警进入指挥层，1961年出任NCPD全市局长。此身份延续原有角色，不另设第二位同时在任的全市警察局长。\r
\r
他重视训练、无线电调度、案件统计和机构纪律，把自己与收取街头保护费的警察区分开。市政厅最初支持他，是因为他承诺同时改善治安和警察形象。\r
\r
他愿意让黑人警员出现在招募宣传中，也会处理损害声誉的个别丑闻，却拒绝让社区组织真正参与警务监督。公开承认系统性问题，在他看来会摧毁警员士气；维护机构逐步成为掩盖问题的理由。\r
\r
M10冲突后，他把行动解释为处理治安投诉。M14中，他将PLP监督执法称为政治干预，并要求统一记录相关事件；Hale由此建立制度化联络。双方交换资源，也争夺主导权，Brennan不接受FBI任意支配NCPD。\r
\r
M34—M38中，他批准部分地方情报共享与警务配合，严重后果出现后维护官方说法并限制材料流转。批准、配合和掩盖责任分别核对，不凭其局长身份推定他知道所有秘密计划。\r
\r
M44使其纪律整顿承诺再次遭质疑。Martha与Sofia要求公开投诉记录，他只愿宣布内部审查。M58曝光后，他尝试把责任集中于下属；R4中，Robert提出居民投诉审查、公开纪律记录和限制政治情报共享，直接触及他的权力基础。\r
\r
结局可被解除职务调查、辞职后继续支持强硬警务，或在其他路线留任。机构问题不因他辞职自动消失，具体命运仍由路线与证据决定。\r
\r
\r
<a id="antagonists"></a>\r
\r
## 4. 反派群像与O'Connor背叛线\r
\r
\r
七名核心反派具有不同的权力基础，各自展开人物线。\r
\r
### 1. George Whitmore——种族隔离主义者\r
\r
历史原型：George Wallace\r
\r
**职务：州长，后成为全国性政治人物。**\r
\r
Whitmore是玩家在序章遇到的第一个政治反派。他公开反对黑人进入白人为主的大学，主张维持种族隔离制度，并以州权为理由抵制联邦政府的干预。\r
\r
1963年，他在大学入学事件中遭遇政治失败，却没有退出政坛，反而凭借强硬的种族政治立场获得部分选民支持。\r
\r
1968年，他参加总统竞选，并利用城市骚乱、黑人解放运动与社会治安问题扩大自己的影响力。\r
\r
他在本作中的作用，是让玩家理解种族主义如何通过选举、行政权力及公共舆论获得政治影响力。\r
\r
最终，Whitmore不一定需要死亡。他甚至可能在黑豹党覆灭之后继续从事政治活动。\r
\r
### 2. Maj. Gen. Charles Hargrove——军事镇压者\r
\r
原创人物，融合1960年代美国国内军事镇压的历史背景。\r
\r
**职务：州国民警卫队司令。**\r
\r
Hargrove具有强烈的种族偏见，也相信军事纪律能够解决国内政治问题。\r
\r
他在1963年的大学事件中首次出现。当联邦政府要求州国民警卫队执行废除种族隔离的命令时，他不得不服从，却对此十分不满。\r
\r
此后，他将黑人革命运动、学生反战运动以及工人罢工视为国内秩序的威胁。\r
\r
他将在三个重要事件中出现：\r
\r
- 1969年Blackwood轰炸：州武装力量参与联邦行动及灾后军事管制。\r
- 1970年校园枪击事件：他负责州国民警卫队的行动，并面临事后调查。\r
- 1972年最后革命：他成为州级军事镇压的主要指挥官，并可能与联邦军队共同参与最终危机。\r
\r
Hargrove是整个故事中最主要的军事反派，但不应将每一名国民警卫队士兵都塑造成与他具有相同思想的人。\r
\r
### 3. Dr. John Caldwell——科学权威的滥用者\r
\r
历史原型：John Charles Cutler及其他塔斯基吉实验研究人员。\r
\r
**职务：联邦公共卫生研究项目负责人、资深医学研究者。**\r
\r
Caldwell是Vivian故事线中的主要反派。\r
\r
他拥有很高的学术地位，经常受到大学邀请发表演讲，也是公共卫生系统中具有影响力的专家。\r
\r
他第一次出场时，甚至可以是Vivian十分尊敬的一名学者。\r
\r
随着调查深入，Vivian发现Caldwell长期参与秘密梅毒研究，并持续为该项目的伦理问题辩护。\r
\r
Caldwell并不认为自己是普通犯罪者。他以科研价值和学术成果为理由，试图证明研究具有继续存在的必要性。\r
\r
他与Hale的关系也并非从实验开始就存在。直到Vivian的调查可能引发政治丑闻时，公共卫生部门的利益才与Black Winter产生直接交集。\r
\r
最终，Caldwell面对的主要不是枪战，而是公开听证、受害者证词、医学伦理调查与司法追责。\r
\r
Vivian应当是这条人物线的真正主角。\r
\r
### 4. Edward Harrington——司法迫害者\r
\r
历史原型：Edward Hanrahan，融合其他相关司法人物。\r
\r
**职务：New Carthage所在县的地方检察官。**\r
\r
Harrington代表黑豹党所面对的司法体系。\r
\r
他的政治生涯与打击有组织犯罪、维护治安的公众形象密切相关。\r
\r
从Trey入狱，到Franklin遇害后的调查，再到Robert遭遇司法追诉，Harrington都将持续出现。\r
\r
但是，他所处理的案件并不全是虚假的。\r
\r
黑豹党内部确实发生过严重犯罪，尤其是在地下经济扩张时期。这些真实案件使Harrington能够将合法刑事调查与针对革命组织的政治迫害混合在一起。\r
\r
他是Robert和Audrey司法剧情中的主要对手。\r
\r
### 5. J. Edward Harrod——联邦反情报体系的最高负责人\r
\r
历史原型：J. Edgar Hoover。\r
\r
**职务：FBI局长。**\r
\r
Harrod并不长期出现在New Carthage，而是通过新闻采访、内部文件、国会听证和与Hale的会议参与剧情。\r
\r
他经历三届总统任期，拥有独立于地方政府和短期选举周期的政治影响力。\r
\r
Black Winter在他的支持下发展成为跨地区的联邦反情报项目。\r
\r
他的存在使玩家意识到，即使击败Hale，也不意味着整个政治镇压体系已经消失。\r
\r
真实COINTELPRO曾针对黑豹党等组织实施渗透、破坏与诋毁活动；FBI亦承认其中存在缺乏违法证据却仍受到干预的组织。\r
\r
### 6. Richard Hale——贯穿全程的联邦对手\r
\r
**职务：FBI New Carthage地方办事处负责人。**\r
\r
Hale依然是游戏最重要的主线反派。\r
\r
但他不再亲自负责所有阴谋。\r
\r
他负责协调地方执法、联邦政治调查及Black Winter相关事务，使不同机构的利益在特定政治危机中产生交集。\r
\r
Hale与其他反派的区别在于：\r
\r
| 人物 | 与Hale的关系 |\r
|--------|--------|\r
| Whitmore | 政治利益时有重合 |\r
| Hargrove | 军事干预的合作方 |\r
| Caldwell | 医疗丑闻掩盖中的利益关联者 |\r
| Harrington | 司法调查及政治案件的合作方 |\r
| Harrod | 上级与政治支持者 |\r
| Raymond Mitchell | 直接参与反情报工作的下属 |\r
| O'Connor | 通过Mitchell与FBI建立秘密联系的线人 |\r
| Bellandi家族 | 合作与冲突并存的地方权力集团 |\r
\r
Hale的命运仍然可变。他可能获得晋升，也可能在Black Winter曝光后受到调查、失去职位，或者在最终虚构冲突中死亡。\r
\r
### 7. William O'Connor——来自组织内部的背叛者\r
\r
历史原型：William O'Neal。\r
\r
**公开职务：黑豹解放党安全事务主管。**\r
\r
**秘密身份：FBI有偿线人。**\r
\r
O'Connor不是一个普通反派，而是玩家曾经真正信任的同志。\r
\r
真实历史中的William O'Neal曾担任芝加哥黑豹党分部安全负责人，同时为FBI提供情报；相关司法档案记录了他在反情报活动中的作用。\r
\r
O'Connor的背叛以长期共同经历形成情感重量。\r
\r
---\r
\r
### O'Connor的长期剧情线\r
\r
O'Connor应当比Franklin更早认识Simone。他可以从一个普通街头人物成长为她最信任的组织成员之一。\r
\r
特别重要的是，Franklin死亡之后，O'Connor依然留在党内。\r
\r
他甚至参加Franklin的葬礼，帮助Simone处理灾后社区事务，并在地下经济扩张时期与玩家共同执行任务。\r
\r
玩家直到后期才真正知道，他曾经参与的许多事件具有另一层含义。\r
\r
他的背叛也不应当解释组织内部发生的所有问题。灾后地下经济的扩张、Robert与Franklin之间的权力竞争，以及Trey后来的权力集中，都有各自独立的原因。\r
\r
O'Connor只是让这些本来存在的矛盾变得更加严重。\r
\r
---\r
\r
\r
\r
### 背叛线的任务节拍\r
\r
| 阶段 | 任务 | 叙事要求 |\r
|---|---|---|\r
| 建立信任 | M03、M06、M11 | 街头伙伴、被捕获释、互助住所；M06不直接告知玩家线人身份。 |\r
| 获得权力 | M14、M21 | 参与安全事务并升任安全主管。 |\r
| 双重生活 | M38、M39、M42 | 与Franklin遇害有关，参加葬礼，仍与Simone处理组织事务。 |\r
| 迟来的真相 | M56 | 档案揭穿身份及Franklin案件关联。 |\r
| 最终对峙 | M57 | 作证、受审、离城或决裂；不得简化为唯一Boss战。 |\r
\r
O'Connor可解释自己受到的压力，但不能抹去行为责任。Franklin不会因玩家选项复活。灾后地下经济的扩张、Robert与Franklin的权力竞争以及Trey后期权力集中，都有独立于线人的原因。\r
\r
\r
<a id="leadership"></a>\r
\r
## 5. 领导权更迭\r
\r
| 阶段 | 领导者 | 任务 | 核心变化 |\r
|---|---|---|---|\r
| 1 | Trey Maxwell | M12—M20 | 黄金时代，Trey、Robert、Franklin、Ed四方合作。 |\r
| 2 | Robert Shaw | M21—M41 | Trey入狱，Robert第一次接管。Ed流亡后，Blackwood遭轰炸。M35起Robert、Franklin与Evelyn共同领导，直至Franklin遇害，Robert遭追诉。 |\r
| 3 | Evelyn Brooks | M42—M49 | Evelyn协调公开党务，Simone掌握地下势力。Trey获释、访华归来后将流亡中的Ed驱逐出党。 |\r
| 4 | Trey Maxwell | M49—M59 | 第二次领导，整顿、Two Lines与第二共同体；M59死亡。 |\r
| 5 | Robert Shaw | M61—M64 | 第二次接管，主持最后革命与统一组织的终结。 |\r
| 6 | 统一组织覆灭 | E01—E08 | Robert赴好莱坞；Simone存活；旧党员形成合作社、政治团体或帮派。 |\r
\r
Robert第二次接管是组织责任的回归，不是重新成为Trey式精神领袖，也不自动推翻Two Lines。他尊重此前政治决议，尽力保护居民、限制不必要的暴力并保留谈判空间。Route IV可以让其选举思想短暂获得实践，但不改变统一组织最终覆灭及E01离城的固定结局。\r
\r
\r
<a id="missions"></a>\r
\r
## 6. 完整主线任务：M01—M64\r
\r
每条任务保留V5.0名称、简介与历史原型。关联人物为本次整理的导航索引，包含直接点名与主题关联，不代表全部角色在同一场景到场。任务顺序是剧情顺序，不等于所借鉴的史实逐日先后顺序。\r
\r
### 序章 — The Schoolhouse Door / 校门之前（1963）\r
\r
联邦介入让 Vivian 获得入学机会。Simone 第一次看到街头力量与制度权力之间的差距；总统遇刺又使民权改革的未来蒙上阴影。\r
\r
| ID | 任务名称 | 任务简介 | 历史原型 / 创作性质 | 关联人物 | 历史索引 |\r
|---|---|---|---|---|---|\r
| M01 | **The Schoolhouse Door** 校门之前 | Simone陪妹妹Vivian前往大学，遭遇州长Whitmore组织的入学阻拦。Hargrove代表州武装力量首次出现。联邦政府最终介入，Vivian成功入学。 | 华莱士阻止黑人入学，1963 | Simone Carter、Vivian Carter、Jonathan F. Kessler、George Whitmore、Maj. Gen. Charles R. Hargrove | H06、H45 |\r
| M02 | **A Nation in Mourning** 举国哀悼 | 总统Kessler遇刺。Carter一家通过广播得知消息。Vivian担心民权改革的未来，副总统Jefferson继任。 | JFK遇刺，1963 | Simone Carter、Vivian Carter、Jonathan F. Kessler、Lawrence B. Jefferson | H07、H44 |\r
\r
### 第一幕 — The Streets / 街头岁月（1965—1966）\r
\r
Simone 与 O'Connor 建立街头友谊，并与 Clarence 的独立黑人社区服务网络展开合作，逐步认识它与 Bellandi 家族的政治及商业联系。女工代表Evelyn Brooks为夜班工人追回欠薪，也让Simone认识了Velvet的互助网络。Marcus K 的思想与死亡促成政治启蒙；她在 Velvet District 建立互助住所，开始把个人财富转化为共同生存的保障。\r
\r
| ID | 任务名称 | 任务简介 | 历史原型 / 创作性质 | 关联人物 | 历史索引 |\r
|---|---|---|---|---|---|\r
| M03 | **Street Kings** 街头之王 | Simone处理West End的帮派冲突，结识年轻的O'Connor，两人逐渐成为街头伙伴。 | 奥克兰的街区生活与美国城市警民冲突。瓦茨事件发生在洛杉矶。 | Simone Carter、William O'Connor | H47、H66 |\r
| M04 | **The Family Business** 家族生意 | Simone先接触Clarence的独立黑人社区服务网络，通过其与Bellandi家族的合作渠道处理商业与街头纠纷，逐渐认识选民服务、合法生意和地方政治之间的联系。她在服务处认识替夜班女工追讨欠薪的Evelyn Brooks。 | D'Alesandro家族、地方政治机器 | Simone Carter、Clarence 'Clay' Redmond、Evelyn Brooks | H04 |\r
| M05 | **The Night Shift** 夜班名单 | Evelyn带Simone走访夜班女工，追讨被抹去的工钱。工友们选出谈判代表，也决定谁能看见自己的姓名。 | 民权立法与就业歧视的时代背景。女工欠薪纠纷为虚构。 | Simone Carter、Evelyn Brooks、Clarence 'Clay' Redmond | H45、H62、H69 |\r
| M06 | **Federal Business** 联邦事务 | 联邦探员Richard Hale与Raymond Mitchell开始调查当地犯罪集团。O'Connor因个人犯罪问题被捕，随后获释。 | FBI有组织犯罪调查；O'Neal被招募经历 | Simone Carter、William O'Connor、Richard Hale、Raymond Mitchell | H05、H24 |\r
| M07 | **Sunday Dinner** 周日的晚餐 | Vivian在家庭聚餐中看到Isaiah的医疗登记卡。随后谈及Leon即将参军的决定。 | 塔斯基吉实验早期伏笔 | Simone Carter、Vivian Carter、Isaiah Walker、Leon Brooks | H03 |\r
| M08 | **A Ticket to Saigon** 前往西贡的车票 | Leon正式参军。Jefferson政府扩大越南战争，Simone第一次感受到战争对街区家庭的影响。 | 1965年越战升级 | Simone Carter、Leon Brooks、Lawrence B. Jefferson | H09 |\r
| M09 | **The Last Speech** 最后的演讲 | Simone接触Marcus K的思想。Marcus随后遇刺，Simone在善后过程中认识Trey和Robert。 | Malcolm X遇刺，1965 | Simone Carter、Marcus K、Trey Maxwell、Robert Shaw | H08、H48 |\r
| M10 | **The Queens' Night** 女王之夜 | Velvet咖啡馆遭警方驱赶。Simone和Evelyn陪常客找住处，面对曝光歧视和保护当事人隐私之间的冲突。 | 康普顿咖啡馆骚乱，1966 | Simone Carter、Thomas K. Brennan、Evelyn Brooks、William O'Connor | H10 |\r
| M11 | **Our House** 我们的家 | Simone和O'Connor修起第一处互助住所。Evelyn与住户争取共同管账、轮值和选举代表的权利。Trey和Robert带来建党邀请。 | 性少数互助网络，部分借鉴后来的STAR House | Simone Carter、William O'Connor、Trey Maxwell、Robert Shaw、Evelyn Brooks | H31、H51 |\r
\r
### 第二幕 — The Golden Age / 黄金时代（1966—1967）\r
\r
Trey、Robert、Franklin、Ed 形成四方合作，Simone 在各部门之间推动行动与社区建设。Evelyn把互助住所的住户会议带进纲领讨论。早餐、医疗和住房让革命拥有具体生活内容；Trey 入狱打破平衡，Robert 第一次接管最高领导权。\r
\r
| ID | 任务名称 | 任务简介 | 历史原型 / 创作性质 | 关联人物 | 历史索引 |\r
|---|---|---|---|---|---|\r
| M12 | **The Panthers** 黑豹 | Trey和Robert创立黑豹解放党。Evelyn带着女工和互助住所的委托加入，承担文化与政治联络工作。 | 黑豹党成立，1966 | Simone Carter、Trey Maxwell、Robert Shaw、Franklin Humphrey、Ed Crawford、Evelyn Brooks | H11、H48 |\r
| M13 | **Ten Points** 十点纲领 | 领导层起草十点纲领。Evelyn要求把女性与性少数的住房、劳动和发言权写进执行细则。 | 黑豹党《十大纲领》 | Simone Carter、Trey Maxwell、Robert Shaw、Franklin Humphrey、Ed Crawford、Evelyn Brooks | H12、H48、H49 |\r
| M14 | **The People's Guard** 人民的卫队 | 党开始公开监督警察执法。O'Connor参与安全事务，逐渐获得Trey和Robert的认可。 | 黑豹党早期自卫活动 | Simone Carter、William O'Connor、Trey Maxwell、Robert Shaw、Thomas K. Brennan | H13、H24、H47 |\r
| M15 | **At the Capitol** 州议会 | 州政府提出限制黑豹党公开活动的新法案，Robert组织抗议。黑豹党首次成为全国性新闻。 | 萨克拉门托议会抗议、《马尔福德法案》，1967 | Simone Carter、Robert Shaw、Jame R. Rhode | H14 |\r
| M16 | **Survival Pending Revolution** 革命之前的生存 | Franklin与Simone建立食品、医疗和住房互助体系，开始将街头收入转向社区建设。 | 黑豹党生存计划，主要发展于1969年以后 | Simone Carter、Franklin Humphrey、Ed Crawford、Robert Shaw | H21 |\r
| M17 | **Breakfast for the People** 人民的早餐 | 第一所免费早餐中心开门。Evelyn把照料和备餐者写进名册，第一张集体照留下了当年的分工。 | 免费儿童早餐计划 | Simone Carter、Franklin Humphrey、Trey Maxwell、Robert Shaw、Ed Crawford、Evelyn Brooks | H21、H60 |\r
| M18 | **Medicine for the People** 人民的医疗 | Simone建立社区诊所。Vivian参与医疗志愿工作，Audrey连接大学师生与社区讨论，Caldwell以大学医学专家的身份登场。 | 黑豹党免费医疗诊所 | Simone Carter、Vivian Carter、Dr. John Caldwell、Dr. Helen Morris、Audrey Dawson | H03、H28、H61 |\r
| M19 | **Four Panthers** 四只黑豹 | Trey主持组织会议，协调Franklin与Ed关于财政和犯罪收入的争论。几位领导人仍然维持深厚的私人关系。 | 架空党内黄金时代 | Simone Carter、Trey Maxwell、Robert Shaw、Franklin Humphrey、Ed Crawford | H59 |\r
| M20 | **Free Trey** 释放特雷 | Trey在与警方有关的严重事件后遭到逮捕，Harrington负责相关司法事务。Free Trey运动开始。 | Huey Newton被捕及Free Huey运动，1967—1968 | Simone Carter、Trey Maxwell、Robert Shaw、Edward Harrington、Richard Hale | H05、H15、H49 |\r
\r
### 第三幕 — The Empty Throne / 空缺的王座（1967—1969）\r
\r
Trey入狱后，Robert接管党务，Franklin和Ed各有拥护者。Kingwood遇刺后的动荡中，Simone与Ed共同参与袭击警察局。司法调查迫使Ed出逃古巴，Black Winter借追查他的国内联系推动联邦轰炸。Vivian追查医学项目，Leon回到家乡。Blackwood在第一次繁荣后沦为废墟。\r
\r
| ID | 任务名称 | 任务简介 | 历史原型 / 创作性质 | 关联人物 | 历史索引 |\r
|---|---|---|---|---|---|\r
| M21 | **Three Men, One Party** 三个人，一个党 | Robert接管党务，Franklin与Ed开始争取更大的政治权力。O'Connor升任安全事务主管。 | 牛顿入狱后的组织权力变化 | Simone Carter、Robert Shaw、Franklin Humphrey、Ed Crawford、William O'Connor | H15、H24 |\r
| M22 | **The Machine** 政治机器 | Anthony Bellandi Jr.就任市长，Clarence引介Simone参加正式社区改革会谈。她以PLP代表身份与家族核心建立直接往来，地方政府、黑豹党与独立黑人建制派在各自权限内展开有限合作。 | Thomas D'Alesandro III就任市长，1967 | Simone Carter、Anthony Bellandi Jr.、Anthony Bellandi Sr.、Elizabeth Bellandi、Clarence Clay Redmond | H04、H16、H46、H66 |\r
| M23 | **War Profits** 战争利润 | Simone接触军工集团负责人Charles Whitaker，发现越战为地方资本带来的巨大经济利益。 | 越战时期的军工经济 | Simone Carter、Charles Whitaker、Lawrence B. Jefferson | H09、H69 |\r
| M24 | **The Missing Records** 消失的记录 | Vivian在大学研究中重新发现Isaiah的医疗项目，注意到患者长期缺乏有效治疗记录。 | 塔斯基吉梅毒实验 | Simone Carter、Vivian Carter、Isaiah Walker、Professor Samuel Bennett | H03、H65 |\r
| M25 | **In the Name of Science** 以科学之名 | Vivian向Caldwell询问研究伦理问题，却遭到回避与学术压力。她首次将发现的实验细节告诉Simone。 | 塔斯基吉实验内部伦理争议 | Simone Carter、Vivian Carter、Dr. John Caldwell | H03、H65 |\r
| M26 | **I Am a Man** 我也是一个人 | 市政工人因劳动条件与种族歧视举行罢工。Michael Kingwood来到New Carthage支持工人。 | 孟菲斯环卫工人罢工，1968 | Simone Carter、Michael Kingwood | H17、H44、H45、H52 |\r
| M27 | **The City Burns** 燃烧的城市 | Kingwood遇刺，城市陷入动荡。Simone与Evelyn协助家属寻找被拘留的工人，Ed提出采取行动。 | 1968年民权领袖遇刺与城市动荡。 | Simone Carter、Michael Kingwood、Robert Shaw、Franklin Humphrey、Ed Crawford、Capt. Patrick Donnelly、Nathaniel 'Nate' Ellis、Clarence 'Clay' Redmond、Evelyn Brooks | H18、H47、H50、H66、H67 |\r
| M28 | **West End Precinct** 西区警察局 | Simone与Ed共同参与袭击西区警察局。事后她拒绝让Ed独自担责，陪Evelyn回访仍在等消息的家属。 | 1968年奥克兰交火是背景。袭击警察局及参与者均为虚构。 | Simone Carter、Ed Crawford、Robert Shaw、Franklin Humphrey、Evelyn Brooks | H50、H53 |\r
| M29 | **Coming Home** 回家 | Leon从越南归来，面临就业困难与战争创伤。Simone帮助他重新融入社区。 | 越战老兵返乡 | Simone Carter、Leon Brooks | H09、H64、H69 |\r
| M30 | **Another Kennedy** 另一个Kessler | 前司法部长Robert F. Kessler竞选总统，希望推动民权与反贫困政策，却在竞选期间遇刺。 | Robert F. Kennedy遇刺，1968 | Simone Carter、Robert F. Kessler | H19 |\r
| M31 | **Law and Order** 法律与秩序 | Noland凭借“法律与秩序”的承诺胜选。选后会议上，Ed收到警局案的新传票。 | 1968年美国总统选举。 | Simone Carter、George Whitmore、Richard Noland、Maj. Gen. Charles R. Hargrove、Richard Hale、Ed Crawford、Robert Shaw、Franklin Humphrey | H20、H50、H53 |\r
| M32 | **Exile in Cuba** 流亡古巴 | 警局案的司法调查和执法压力迫使Ed出逃古巴。Simone留在城里，联邦方面借追查Ed的国内关系把矛头指向Blackwood。 | 1968年克利弗流亡海外的经历。追查牵连Blackwood为架空改编。 | Ed Crawford、Simone Carter、Robert Shaw、Franklin Humphrey | H53 |\r
| M33 | **The Promised Land** 应许之地 | Blackwood迎来第一次繁荣。庆典上Evelyn让居民自己发言。Ed已在古巴，追查其国内联系的压力正逼近街区。 | 黑人社区经济建设、Black Wall Street意象 | Simone Carter、Franklin Humphrey、Robert Shaw、Evelyn Brooks、Vivian Carter | H01、H60 |\r
| M34 | **Blackwood Massacre** 黑木区大屠杀 | Ed出逃古巴后，Black Winter以追查其国内联络网为由推动联邦轰炸Blackwood。Simone与Evelyn救援，Franklin幸存。 | 借鉴1921年塔尔萨大屠杀与1985年MOVE轰炸。联邦轰炸、Ed出逃与袭击案之间的因果均属架空。 | Simone Carter、Richard Hale、Maj. Gen. Charles R. Hargrove、Richard Noland、Thomas K. Brennan、Supt. Russell V. Vance、Evelyn Brooks、Franklin Humphrey、Robert Shaw | H01、H42、H53 |\r
\r
### 第四幕 — The Dark Age / 黑暗时代（1969—1970）\r
\r
Blackwood轰炸后，Evelyn接替Ed，与Robert、Franklin组成新的领导三角。Simone接手Ed的地下势力。Franklin组织跨社区联盟后遇害，错误指控酿成党内命案，Robert遭到追诉。Evelyn主持公开事务，Simone手里的钱能让厨房开门，也让街坊不敢进门。\r
\r
| ID | 任务名称 | 任务简介 | 历史原型 / 创作性质 | 关联人物 | 历史索引 |\r
|---|---|---|---|---|---|\r
| M35 | **From the Ashes** 从灰烬中重生 | 安置点推选Evelyn Brooks进入中央。她接替Ed，与Robert、Franklin共同领导。居民必须在Bellandi的重建条件和漫长的等待之间作选择。 | 塔尔萨灾后重建 | Simone Carter、Franklin Humphrey、Anthony Bellandi Jr.、Evelyn Brooks、Robert Shaw | H01、H51、H62、H66 |\r
| M36 | **Who Pays the Bill?** 谁来付账 | Simone接手Ed留下的犯罪和地下势力，救援车得以重新上路。Evelyn追问谁为这笔钱负责，第一张收据留下了Simone的名字。 | 虚构的地下经济与救援冲突。 | Simone Carter、Evelyn Brooks、Franklin Humphrey | H53 |\r
| M37 | **Rainbow** 彩虹 | Franklin联合黑人帮派、拉丁裔社区及贫困白人工人，建立United People's Front。 | Fred Hampton与彩虹联盟，1969 | Simone Carter、Franklin Humphrey、José Mendoza、Walter Freeman | H22 |\r
| M38 | **Judas** 犹大 | Franklin在政治影响力不断扩大的时期遭到谋杀。O'Connor在背后负有责任，但其真实身份尚未被公开。 | Fred Hampton遇害、William O'Neal背叛，1969 | Simone Carter、Franklin Humphrey、William O'Connor、Raymond Mitchell、Richard Hale、Edward Harrington | H05、H23、H24、H54 |\r
| M39 | **The Funeral of a Brother** 兄弟的葬礼 | Franklin的葬礼上，Robert、Evelyn、Simone和O'Connor各自追忆旧友。联盟代表追问，今后谁还能替他们作保。 | 黑豹党领导人遇害后的政治危机 | Simone Carter、Robert Shaw、William O'Connor、Evelyn Brooks | H23、H54 |\r
| M40 | **The Wrong Man** 错误的嫌疑人 | 党内出现严重的线人恐慌。一名无辜党员遭到错误指控并遇害，真正的线人O'Connor仍未暴露。 | Alex Rackley谋杀案，1969 | Simone Carter、William O'Connor、Robert Shaw、Edward Harrington | H25 |\r
| M41 | **The Trial** 审判 | Harrington利用组织内部真实发生的犯罪及政治调查追诉Robert。Robert无法正常履行领导职责。Evelyn接下公开事务，越来越多的人转向Simone要钱。 | 纽黑文黑豹党审判、芝加哥审判 | Simone Carter、Robert Shaw、Edward Harrington、Audrey Dawson、Sheriff Calvin D. Kincaid、Evelyn Brooks | H26、H55、H56、H62 |\r
| M42 | **Two Ledgers** 两本账 | Evelyn主持党内公开事务。Simone用接手的地下生意填补财政缺口，西区商户却开始为这些钱付出代价。 | 黑豹党内部暴力与后期犯罪问题的架空融合 | Simone Carter、William O'Connor、Capt. Patrick Donnelly、Evelyn Brooks | H62 |\r
| M43 | **Blood Money** 血钱 | Simone接手的地下网络伤害了曾经得到党帮助的居民。Evelyn要求公开听证，商户转向Ellis和Redmond求助。 | 革命组织犯罪化，架空剧情 | Simone Carter、Franklin Humphrey、Nathaniel 'Nate' Ellis、Capt. Patrick Donnelly、Clarence 'Clay' Redmond、Evelyn Brooks | H60、H66 |\r
| M44 | **Stonewall** 石墙 | Velvet District再次发生针对性少数群体的警方冲突。Martha Jackson与Sofia Ramírez建立独立解放组织。Evelyn支持Martha与Sofia争取独立发言权。 | 石墙骚乱，1969 | Simone Carter、Martha Jackson、Sofia Ramírez、Thomas K. Brennan、Evelyn Brooks | H27、H31 |\r
| M45 | **Four Dead in North Hill** 北山大学的四名死者 | Noland政府扩大越战范围后，大学爆发反战示威。Hargrove领导的州国民警卫队卷入校园枪击事件，Simone寻找Vivian。 | 肯特大学枪击事件，1970 | Simone Carter、Vivian Carter、Maj. Gen. Charles R. Hargrove、Richard Noland | H29、H57、H68 |\r
| M46 | **Free Audrey** 释放奥德丽 | Audrey遭到司法追诉与逮捕。Vivian沿既有大学联系发起声援，Simone协调社区力量，Trey与Robert通过书信及法律联络支持她，Leon扩大老兵互助。 | Angela Davis案件，1970—1972 | Simone Carter、Audrey Dawson、Vivian Carter、Leon Brooks、Edward Harrington、Trey Maxwell、Robert Shaw | H30、H57 |\r
\r
### 第五幕 — The Return / 领袖归来（1970—1971）\r
\r
Trey 获释后访华，归来后与流亡古巴的Ed公开决裂，将他驱逐出党。Simone必须向居民交代自己接手的生意。Robert 此后再度被捕并获释，其选举与改革路线在 Two Lines 中被否决。他淡出核心、整理党史并开始写作，但仍留在 New Carthage，为终章的第二次接管保留人物基础。\r
\r
| ID | 任务名称 | 任务简介 | 历史原型 / 创作性质 | 关联人物 | 历史索引 |\r
|---|---|---|---|---|---|\r
| M47 | **Free at Last** 重获自由 | Trey获释。Simone带他重访旧街区，Evelyn把公共开支和商户投诉交给他。 | Huey Newton出狱，1970 | Simone Carter、Trey Maxwell、Evelyn Brooks | H32、H60 |\r
| M48 | **The Road to Beijing** 北京之路 | Trey受邀访问中国，Simone随代表团访问工厂、学校、医疗设施和集体经济组织。 | Huey Newton访华，1971 | Simone Carter、Trey Maxwell | H35、H59 |\r
| M49 | **The Exile** 放逐 | 访华归来，Trey与流亡海外的Ed公开决裂，将他驱逐出党。Evelyn与Simone必须交代国内资金的去向。 | Newton与Cleaver决裂，架空调整顺序 | Simone Carter、Trey Maxwell、Ed Crawford、Evelyn Brooks | H34、H53 |\r
| M50 | **The Lonely Chairman** 孤独的主席 | Robert在Ed被驱逐后入狱，获释后发现组织已经重新围绕Trey建立领导体系。 | Bobby Seale司法经历的架空融合 | Simone Carter、Robert Shaw、Edward Harrington | H26、H56 |\r
| M51 | **Two Lines** 两条路线 | Robert提出选举及制度改革路线，与Trey的革命共同体主义展开党内辩论。Robert最终被否决。 | 黑豹党路线分歧及后来的选举政治 | Simone Carter、Robert Shaw、Trey Maxwell、Clarence 'Clay' Redmond、Evelyn Brooks | H39、H46、H59 |\r
| M52 | **The Silent Founder** 沉默的创始人 | Robert退出党内核心决策，开始整理过去的革命经历并尝试写作，但仍留在New Carthage。 | Bobby Seale后期人生的架空改编 | Simone Carter、Robert Shaw | H40、H49 |\r
\r
### 第六幕 — The Second Commonwealth / 第二共同体（1971—1972）\r
\r
第二共同体把合作经济、住房与医疗带到全城。Evelyn让早年互助住所的争论重新回到大会，争取女性与性少数的实际表决权。Vivian揭露医学丑闻，Simone查明O'Connor的身份。Black Winter档案让警察局遇袭案与Blackwood轰炸的因果关系浮出水面。\r
\r
| ID | 任务名称 | 任务简介 | 历史原型 / 创作性质 | 关联人物 | 历史索引 |\r
|---|---|---|---|---|---|\r
| M53 | **The Second Commonwealth** 第二共同体 | Simone与Trey将合作经济、集体住房、公共医疗及居民议会推广至全城。 | 黑豹党生存计划与革命共同体主义 | Simone Carter、Trey Maxwell、Vivian Carter、Dr. Helen Morris | H28、H51、H59、H60、H61 |\r
| M54 | **All Power to All People** 一切权力归于全体人民 | Trey公开支持妇女解放及同性恋解放运动，组织讨论性别平等、社区权力与民主制度。Evelyn将当年搁置的代表资格重新列入议程。 | 牛顿支持妇女及同性恋解放的公开信，1970 | Simone Carter、Trey Maxwell、Audrey Dawson、Martha Jackson、Sofia Ramírez、Evelyn Brooks | H33、H58、H62 |\r
| M55 | **The Human Files** 人体档案 | Vivian与Peter Whitman、记者Jane Harlow共同完成医学调查。Caldwell参与的秘密梅毒实验被公开。 | 塔斯基吉梅毒实验曝光，1972 | Simone Carter、Vivian Carter、Dr. John Caldwell、Dr. Raymond Voss、Dr. William Bradford、Nurse Evelyn Reed、Peter Whitman、Jane Harlow、Isaiah Walker | H03、H38、H65 |\r
| M56 | **The Informant** 告密者 | Black Winter相关档案逐渐曝光，Simone终于发现O'Connor是FBI线人，并确认其与Franklin遇害存在关联。 | COINTELPRO曝光及O'Neal身份 | Simone Carter、William O'Connor、Raymond Mitchell、Richard Hale | H05、H24、H36、H63 |\r
| M57 | **The Price of Betrayal** 背叛的代价 | Simone与O'Connor发生最终对峙。O'Connor解释自己的过去，玩家决定如何处理两人的关系及相关证据。 | 架空人物剧情 | Simone Carter、William O'Connor、Raymond Mitchell | H05、H24 |\r
| M58 | **Black Winter** 黑色寒冬 | Hale、Harrod、Harrington、医学机构与部分地方政治人物的秘密关系逐渐公开，New Carthage陷入政治危机。Evelyn查到联邦方面借Ed出逃升级行动的记录。 | COINTELPRO曝光，1971 | Simone Carter、Richard Hale、J. Edward Harrod、Edward Harrington、Vivian Carter、Audrey Dawson、Dr. John Caldwell、Thomas K. Brennan、Nathaniel 'Nate' Ellis、Capt. Patrick Donnelly、Sheriff Calvin D. Kincaid、Supt. Russell V. Vance、Clarence 'Clay' Redmond、Evelyn Brooks | H05、H36、H63 |\r
\r
### 第七幕 — All Power / 最后的革命（1972）\r
\r
Trey 死于街头犯罪相关事件，Robert 在葬礼后第二次接掌领导权。Leon 的老兵营地遭清除，引爆全城危机。M63 分流至五种革命高点，随后汇入 M64：统一的黑豹解放党最终覆灭。\r
\r
| ID | 任务名称 | 任务简介 | 历史原型 / 创作性质 | 关联人物 | 历史索引 |\r
|---|---|---|---|---|---|\r
| M59 | **Death of a Panther** 黑豹之死 | Trey在一起与街头犯罪势力有关的事件中被杀。他的死亡促成党内最后一次团结。 | Huey Newton于1989年被杀，架空提前 | Simone Carter、Trey Maxwell | H43 |\r
| M60 | **The People's Funeral** 人民的葬礼 | 全城举行Trey的葬礼。Robert重返组织核心，Ed可能表达哀悼，幸存同志重新聚集。 | 革命领袖葬礼与群众运动 | Simone Carter、Robert Shaw、Ed Crawford、Evelyn Brooks | H54 |\r
| M61 | **The Last Chairman** 最后的主席 | Robert在Simone及其他干部邀请下重新接管党内领导权，主持最后一次政治整合。 | 架空剧情 | Simone Carter、Robert Shaw、Daniel Hollis、Audrey Dawson、Evelyn Brooks | H62 |\r
| M62 | **The Second Bonus March** 第二次补偿金进军 | Leon组织越战老兵建立营地并举行游行。营地遭到强制清除，引发全城政治危机。 | Bonus Army，1932；Dewey Canyon III，1971 | Simone Carter、Leon Brooks、Robert Shaw、Maj. Gen. Charles R. Hargrove | H02、H37、H52、H64 |\r
| M63 | **All Power** 一切权力 | Robert与Simone主持最后的革命，根据此前社会建设成果进入不同规模的终章分支。 | 架空社会主义革命 | Simone Carter、Robert Shaw、Leon Brooks、Richard Noland、Gen. Douglas Mercer、Maj. Gen. Charles R. Hargrove、Richard Hale | H58 |\r
| M64 | **The Last Panther** 最后的黑豹 | 无论革命达到什么高度，黑豹解放党最终覆灭，Robert与Simone面对组织解体的现实。 | 黑豹党最终解体，架空压缩至1972年 | Simone Carter、Robert Shaw、Richard Hale | H41 |\r
\r
### 重点连续性\r
\r
- M26的罢工引出M27的哀悼与动荡。M28由Simone与Ed自行决定参与袭击，M31传唤升级，M32出逃触发联邦追查。\r
- M34明确是跨年代融合的虚构灾难，继而进入M35重建、M36地下网络交接与M37联盟。\r
- M40的错误指控与真实党内犯罪是M41司法危机的直接原因。\r
- M47—M52保留获释、访华、驱逐Ed、Robert司法经历、路线失败、留城写作的顺序。\r
- M55由Vivian、举报人、记者与受害者共同完成医学揭露；Simone支持但不代替他们决定。\r
- M56—M58完成背叛与阴谋揭露；曝光过程延续到1972年。\r
- M59不必由Hale策划。Trey死于他试图改造却未能彻底解决的街头犯罪社会。\r
- M61是Robert第二次接管，M63是终章入口，M64是五路线共同的组织终结。\r
\r
\r
<a id="routes"></a>\r
\r
## 7. M63终章：五条路线与21个分支任务\r
\r
**结构：M62 → M63 → 一条对应路线的分支任务 → M64 → 尾声。**\r
\r
路线由此前社会建设成果与政治关系决定；当前未设定具体数值门槛。分支ID B01—B21为本次新增稳定索引，不增加主线数量。\r
\r
### R1 — The Purge / 大清洗\r
\r
**革命最高点：地方政治组织。**\r
\r
群众基础薄弱，司法追诉与反情报行动击穿组织。Robert 与 Simone 只能寻找幸存者，见证核心网络瓦解。\r
\r
**主要对立者：**Richard Hale、Edward Harrington。\r
\r
| 分支ID | 分支任务 | 任务简介 |\r
|---|---|---|\r
| B01 | The Final Indictment / 最后的起诉 | Harrington推动针对组织领导层的大规模司法追诉。 |\r
| B02 | End of the Party / 党的终结 | Hale及联邦反情报部门瓦解黑豹党的组织体系。 |\r
| B03 | The Survivors / 幸存的人们 | Robert与Simone寻找幸存成员，并面对组织已经无法恢复的现实。 |\r
\r
### R2 — The Broken Rainbow / 破碎的彩虹\r
\r
**革命最高点：全城群众运动。**\r
\r
Franklin 留下的联盟促成全城动员。紧急措施与利益分歧使工会、学生和社区逐步退出，政府重获治理主动权。\r
\r
**主要对立者：**Richard Hale、Jame R. Rhode、Maj. Gen. Charles R. Hargrove。\r
\r
| 分支ID | 分支任务 | 任务简介 |\r
|---|---|---|\r
| B04 | One Last March / 最后一次进军 | Robert与Leon组织最后一次全城群众运动。 |\r
| B05 | A City Divided / 分裂的城市 | 州政府实施紧急措施，不同社会组织开始出现分歧。 |\r
| B06 | The Broken Coalition / 联盟破裂 | 工会、学生组织和各社区陆续退出联盟，黑豹党失去群众基础。 |\r
\r
### R3 — The Last Commune / 最后的公社\r
\r
**革命最高点：社会主义自治共同体。**\r
\r
共同体拥有独立互助经济。外部限制与内部财政争议使中央组织失去统合能力；部分合作社、诊所和居民委员会独立存续。\r
\r
**主要对立者：**Vincent Bellandi、Arthur Ramsfield、Richard Hale、Jame R. Rhode。Bellandi家族仅其中的强硬派构成主要对立，不能把整个家族统一列作反派。\r
\r
| 分支ID | 分支任务 | 任务简介 |\r
|---|---|---|\r
| B07 | The People's Council / 人民议会 | 多个社会主义社区建立共同代表会议。 |\r
| B08 | Two Cities / 两座城市 | 自治共同体与传统资本主义城市体系发生政治及经济冲突。 |\r
| B09 | The Price of Independence / 独立的代价 | 外部压力与内部财政争议使地方社区逐渐脱离中央组织。 |\r
| B10 | A Thousand Communities / 千百个共同体 | 部分合作社和公共设施独立存续，但统一黑豹党解体。 |\r
\r
### R4 — The People's Government / 人民政府\r
\r
**革命最高点：合法市政治理。**\r
\r
Robert 曾被否决的选举路线重新成为实践方案。联合政府短暂推动全城改革，却在州与联邦压力、金融约束及内部裂变中倒台。\r
\r
**主要对立者：**Jame R. Rhode、Richard Noland。\r
\r
| 分支ID | 分支任务 | 任务简介 |\r
|---|---|---|\r
| B11 | The Ballot / 选票 | Robert曾经被否决的选举路线重新获得支持。 |\r
| B12 | City Hall / 市政厅 | 联合人民阵线取得市政治理权。 |\r
| B13 | Government of the People / 人民的治理 | Robert与Simone开始推进城市级公共服务和经济改革。 |\r
| B14 | The Constitutional Crisis / 宪制危机 | 州政府、联邦政府及联合政府内部出现严重政治争议。 |\r
| B15 | The Last Administration / 最后的政府 | 联合政府倒台，黑豹党失去统一领导体系。 |\r
\r
### R5 — The Fallen Republic / 共和国之殇\r
\r
**革命最高点：临时人民政权。**\r
\r
人民委员会与旧政府形成双重权力，临时人民政府接管城市。总统公开拒绝承认，联邦军事干预与联盟裂化最终摧毁政权。\r
\r
**主要对立者：**Richard Noland、Gen. Douglas Mercer、Maj. Gen. Charles R. Hargrove、Richard Hale。\r
\r
| 分支ID | 分支任务 | 任务简介 |\r
|---|---|---|\r
| B16 | Dual Power / 双重权力 | 市政府与人民委员会同时拥有实际社会治理能力。 |\r
| B17 | The Red City / 红色之城 | 临时人民政府成立，Robert与Simone参与城市治理。 |\r
| B18 | Presidential Address / 总统讲话 | 总统Noland发表全国讲话，拒绝承认临时政权。 |\r
| B19 | Federal Intervention / 联邦干预 | Gen. Douglas Mercer率领的联邦军事力量介入危机，Hargrove参与州级行动。 |\r
| B20 | The Fallen Republic / 共和国之殇 | 临时人民政府遭到镇压，革命联盟发生不可逆转的裂化。 |\r
| B21 | No More Panthers / 再无黑豹 | Robert与Simone接受统一组织已经覆灭的事实。 |\r
\r
R5是对抗程度最高的路线，也是国家级政治人物直接进入主线的分支。路线高点不同，统一PLP最终覆灭的固定结果不变；合作社、公共服务、地方改革或民间记忆可留下不同遗产。\r
\r
\r
<a id="epilogues"></a>\r
\r
## 8. 尾声任务：E01—E08\r
\r
所有路线完成M64后进入人物结局。E01是Robert固定归宿；E02—E05描述法律处境，E06—E07描述社会身份，E08呈现革命之后的世界。法律结局可以形成先后变化，例如服刑后获释或特赦；The Broker可与特赦、无罪释放等组合，不能把8个候选尾声误写成8条完全互斥路线。\r
\r
| ID | 任务 | 类型 | 剧情简介 |\r
|---|---|---|---|\r
| E01 | Fade Out / 淡出 | 固定尾声 | Robert正式离开New Carthage，前往好莱坞发展电影编剧事业。他保存党报、照片、会议记录及革命经历，希望用电影讲述历史。Simone自由时在车站告别；被捕时通过监狱探视或信件完成。 |\r
| E02 | The Fugitive / 逃亡者 | 法律处境 | Simone在组织覆灭后成为通缉犯，重新进入城市地下社会。 |\r
| E03 | Years Behind Bars / 铁窗岁月 | 法律处境 | Simone遭到判刑，在监狱中得知旧组织已经裂化，随后获释返回城市。 |\r
| E04 | The Pardoned / 被特赦者 | 法律处境 | 政治和解、公众舆论或Bellandi家族关系促成Simone获特赦。 |\r
| E05 | Not Guilty / 无罪释放 | 法律处境 | 针对Simone的指控因证据及司法程序而被撤销，或者最终未能定罪。 |\r
| E06 | The Broker / 权力掮客 | 社会身份 | 在这一候选结局中，Simone以独立掮客身份进入Bellandi家族的政商合作网络，同时保留地下社会影响力，成为黑白通吃的人物。 |\r
| E07 | The Survivor / 幸存者 | 社会身份 | Simone以独立身份重新开始生活，不再隶属于任何统一政党。 |\r
| E08 | After the Revolution / 革命之后 | 世界状态 | 昔日党员形成新的帮派、合作社及政治组织，Simone重新进入开放世界。 |\r
\r
**所有路线中Simone必然存活。** 若她处于逃亡状态，与Robert的告别可通过信件等方式完成；好莱坞编剧是Robert的虚构固定结局，不是Bobby Seale的真实生平结论。\r
\r
\r
<a id="history"></a>\r
\r
## 9. 真实历史事件与任务完整索引\r
\r
档案按真实年代排列，H01至H43沿用旧编号。史实记录与游戏改编分列，历史背景只表明时代或主题关联。\r
\r
| ID | 真实事件或时期 | 实际年份 | 地点 | 史实记录 | 对应任务 | 映射性质 | 改编边界 | 参考来源 |
|---|---|---|---|---|---|---|---|---|
| H01 | 塔尔萨大屠杀 | 1921 | 俄克拉荷马州 · 塔尔萨 | 铁路把塔尔萨的黑人居民区和白人商业区隔开。黑人在城里许多柜台前得不到服务，便在铁轨北面开起自己的商店、旅馆和剧院。格林伍德大道两旁，医生和律师的事务所常开在店铺楼上，楼下的生意也养活着整个家庭。<br><br>1921年5月，塔尔萨一名黑人青年被指在电梯里袭击了白人女职员。当地报纸刊出指控后，白人聚集到法院外。担心青年会遭私刑，一些黑人居民带枪赶来保护他。双方发生冲突，枪声响起。<br><br>从5月31日夜间到次日，白人暴徒涌入格林伍德。这里原有黑人经营的银行、旅馆和报社，三十多个街区在劫掠和纵火中被毁。数千人失去住所，幸存者一边住在帐篷里，一边设法在原址重建。<br><br>大火熄灭后，许多黑人居民仍被集中扣留，要由白人出面担保才能离开。市里又想用新的防火规定限制原址重建，要求房主使用更昂贵的材料。黑人律师向法院提出挑战，保住居民在自家土地上盖房的权利。最初被捕的青年迪克·罗兰后来获释，指控也被撤销。 | M33、M34、M35 | 跨年代融合 | Blackwood借用黑人商业区毁灭与重建的意象；并非1969年发生过同名联邦轰炸。 | S05、S95、S99 |
| H03 | 塔斯基吉梅毒实验 | 1932—1972 | 阿拉巴马州 · 梅肯县 | 1932年，美国公共卫生署在阿拉巴马州招募了600名黑人男性，称能免费给他们治“坏血”。当地人用这个说法泛指贫血、乏力和梅毒等多种病症。这600人中，399人入组时已患梅毒，另201人没有梅毒，作为对照。研究人员想观察梅毒长期得不到治疗会怎样发展。<br><br>梅肯县不少家庭靠佃农收入生活，平时很少有钱见医生。参加研究能得到免费体检、餐食和丧葬保险。研究人员定期抽血检查，还把用来判断病情的腰椎穿刺说成一次接受“特殊治疗”的机会。<br><br>参加者以为自己在看病，既没有充分了解研究目的，也没有机会据此决定是否参加。等到青霉素成为有效的标准疗法，研究人员仍未为患病者提供适当治疗。研究于1972年终止，前后持续了四十年。<br><br>四十年间，能治病的药物和医生手里的资料都在增加，参加者却一直不知道自己究竟被安排在哪一组。研究结束后，政府为幸存者设立医疗福利计划，后来把符合条件的妻子、遗孀和子女也纳入保障。1997年，克林顿总统代表联邦政府正式道歉。 | M07、M18、M24、M25、M55 | 历史改编 | 未取得知情同意并隐瞒、延误或不给予适当治疗；不能写成主动感染实验。 | S01、S09 |
| H02 | 补偿金大军进军华盛顿（Bonus Army） | 1932 | 华盛顿特区 | 第一次世界大战结束后，美国政府向老兵发放服役补偿凭证，多数要到1945年才能兑现。大萧条中，失业的老兵等不了十几年。1932年春，他们带着家人来到华盛顿，在河岸用木板和旧铁皮搭起营地。<br><br>许多人穿着旧军装，搭货车、扒火车，沿途加入队伍。营地里有厨房、值勤表和专人负责卫生。华盛顿警察局长格拉斯福德自己也上过战场，他向国会申请七万五千美元购买食物，没能得到批准。<br><br>提前付款的法案在众议院通过，却在参议院受挫。7月28日，警察清场时开枪打死两名老兵。随后军队动用骑兵和催泪瓦斯驱散人群，河对岸的营地也被烧毁。<br><br>下令驱散老兵的是胡佛政府，带兵上街的是麦克阿瑟将军。报纸刊出坦克开上首都街道、妇女抱着孩子逃离浓烟的照片。原想提前拿到补偿金来付房租、买食物的家庭，如今连临时栖身的窝棚也丢了。直到1936年，国会才批准提前发放补偿金。 | M62 | 跨年代融合 | 与1971年越战老兵运动合成为1972年的第二次补偿金进军。 | S07 |
| H04 | 地方政治机器与D'Alesandro家族 | 1947—1971 | 马里兰州 · 巴尔的摩 | 在巴尔的摩的小意大利街区，选民遇到找工作、办手续一类难题，常会直接上门找民主党政治人物托马斯·达历山德罗二世。家人帮他接电话、记下请托，街坊也知道该找谁追问事情办到了哪一步。<br><br>这些记录在家里有个专门的名字，叫“人情档案”。来人要找谁、过去曾为谁解决过工作或吃饭问题，都有人记得。小女儿南希也和哥哥们一样从小帮忙值电话。多年后，她以婚后的姓氏佩洛西进入美国国会。<br><br>达历山德罗二世当过国会议员，1947年起连续担任三届市长，1959年卸任。儿子后来从市议会走上同一职位。两代人的选举生涯，展现了地方政党如何靠街区里日积月累的人情往来维系选民支持。<br><br>当时所谓的“政治机器”，在街区里就有这样一副日常面貌。选举日之前，组织者知道哪家人最近搬了家、谁能帮忙联系邻居。平时来求助的居民也知道，递到市政厅的一张表格如果迟迟没有回音，还能到哪个街角、哪户人家去敲门。 | M04、M22、E06 | 原型借鉴 | Bellandi的腐败、地下交易与主角关系均为虚构。 | S10、S11 |
| H05 | 联邦反情报计划 COINTELPRO | 1956—1971 | 美国 · 联邦调查局 | 1956年，美国联邦调查局启动代号为COINTELPRO的反情报计划，最初目标是美国共产党。此后，黑人运动团体、反战组织和三K党等立场各异的团体也先后被列为对象，许多人的合法政治活动受到监视。<br><br>这项计划把搜集情报和干预组织运作交给同一套机构。地方分局会把拟采取的行动写成备忘录，说明想让哪个人失去支持、希望破坏哪两个团体之间的联系，再送交总部审批。行动对象通常没有机会看到有关自己的指控。<br><br>探员通过线人了解组织内部情况，还会冒用成员的口吻寄出匿名信，让盟友彼此猜疑，或让负责人怀疑身边的人在告密。1971年，内部文件外泄，局方下令终止计划。几年后，国会开始公开追查这些行动。<br><br>后来公布的档案里，有些信件留下了两种版本。一份是受信人可能看到的匿名警告，另一份是探员附在草稿旁、向上级解释用意的公文。把两者放在一起，调查人员才得以辨认，运动内部看似出自熟人的指责，有些其实来自调查局办公室。 | M06、M20、M38、M56、M57、M58 | 历史改编 | Black Winter是虚构项目，医学掩盖及1969年轰炸关联属于游戏创作。 | S03、S12 |
| H06 | 华莱士阻止黑人入学 | 1963 | 阿拉巴马州 · 塔斯卡卢萨 | 早在1956年，奥瑟琳·露西就靠一场联邦诉讼进入阿拉巴马大学。她上课才几天，校园里便出现向她投掷杂物、围堵汽车的白人暴徒。校方先以安全为由让她停课，随后将她开除。此后七年，学校始终没能让黑人学生安心留在课堂里。<br><br>联邦法院已经下令阿拉巴马大学接收黑人学生，州长乔治·华莱士却承诺要维持校园种族隔离。1963年6月11日，薇薇安·马隆和詹姆斯·胡德来校注册时，华莱士站在福斯特礼堂门口，拒绝让路。<br><br>肯尼迪总统将州国民警卫队调归联邦指挥。此前听命于州长的警卫队将领回到礼堂，要求华莱士执行法院命令。州长离开后，两名学生当天办完注册。肯尼迪当晚发表电视讲话，呼吁国会通过民权立法。<br><br>那天的新闻镜头大多对着礼堂门口的州长，两名学生却还要在镜头撤走后继续生活。马隆选择留下，攻读商科，1965年成为该校第一位取得学位的黑人毕业生。胡德离校后到别处继续学业，多年后又回到阿拉巴马大学取得博士学位。 | M01 | 历史改编 | 将阿拉巴马大学事件移置到虚构哥伦比亚州；Hargrove为综合虚构人物。 | S13、S02 |
| H44 | 向华盛顿进军 | 1963 | 华盛顿特区 · 林肯纪念堂 | 1963年夏，美国南方的黑人仍可能因为肤色被餐馆拒之门外，在北方找工作也会遇到种族门槛。工会领袖菲利普·伦道夫和组织者贝亚德·拉斯廷联合民权团体，把就业、最低工资和结束种族隔离列在同一份游行诉求里。<br><br>要让这么多人在同一天抵达首都，组织者提前联系工会、教会和地方团体，安排包车和专列，印制乘车与集合说明。有人坐了一夜长途车，随身带着不易变质的午餐，还要记清散会后到哪里找到送自己回家的车。<br><br>8月28日，约25万人从华盛顿纪念碑一带走到林肯纪念堂。工人、教士、学生和演艺界人士站在倒影池两旁，听马丁·路德·金发表“我有一个梦想”演讲。当天，游行代表还到白宫面见肯尼迪，敦促他推动民权法案。<br><br>现场节目单上，工会领袖、宗教人士、学生代表和歌手轮流登台。学生领袖约翰·刘易斯直到演讲前还在和其他组织者商量措辞，他认为政府提出的法案远不足以保护南方的登记选民。即使能一起走到纪念堂前，各团体对国会该走多远仍有分歧。 | M02、M26、B04 | 历史背景 | 游行的就业诉求把工人和民权组织联系在一起。游戏将这种联合动员移到新迦太基的街头。 | S63 |
| H07 | 约翰·肯尼迪遇刺（JFK） | 1963 | 得克萨斯州 · 达拉斯 | 1963年11月22日，美国总统约翰·肯尼迪到得克萨斯州访问。中午，车队沿达拉斯市中心的街道驶向午宴会场，敞篷车转入迪利广场后传来枪声。肯尼迪和同车的州长约翰·康纳利都中了弹。<br><br>车队前进得很慢，沿街站满了来看总统的市民。有人带着家用摄影机，服装商亚伯拉罕·泽普鲁德就站在广场一侧的水泥高台上。他拍下的短短一段彩色影像，后来成为调查人员比对汽车位置、乘客反应和枪声间隔的重要依据。<br><br>肯尼迪和康纳利被送往帕克兰医院。州长幸存，肯尼迪于下午一点被宣告死亡。约一个半小时后，副总统林登·约翰逊在尚未起飞的“空军一号”上宣誓就职。总统遗孀杰奎琳站在他身旁，随后一同护送灵柩回到华盛顿。<br><br>警方当天逮捕了在广场旁教科书仓库工作的李·哈维·奥斯瓦尔德。两天后，警察押送他转往县监狱时，夜总会老板杰克·鲁比在电视镜头前将他枪杀。案件失去了公开审判被告的机会，约翰逊随后委任首席大法官沃伦主持调查。 | M02 | 历史改编 | 虚构总统Kessler承接叙事；不将真实事件的责任归入Black Winter。 | S14 |
| H45 | 《民权法》签署 | 1964 | 华盛顿特区 · 白宫 | 1963年，伯明翰警察用警犬和高压水枪对付反隔离示威者，画面经电视传遍美国。肯尼迪总统向国会提出民权法案。他遇刺后，继任者约翰逊继续推动立法。参议院经过长时间的阻挠议事，才凑足票数结束辩论。<br><br>争执最久的一点是，联邦政府凭什么管一家私人旅馆怎样做生意。法案起草者把旅馆接待跨州旅客、餐馆从外州购进食材等事实写进适用条件。业主拒绝接待黑人，结果可能是一个家庭驾车穿过几个州都找不到能投宿的地方。<br><br>1964年7月2日，约翰逊签署《民权法》。受法律约束的餐馆和旅馆不能再因肤色拒绝接待顾客，联邦政府也有权介入学校取消隔离的诉讼。法律还禁止雇主在招聘、解雇和升迁时因种族、宗教或性别等原因区别待人。<br><br>同年年底，最高法院审理了亚特兰大一家汽车旅馆和伯明翰一家烤肉餐馆提出的诉讼，两案都确认了国会干预这类歧视的权力。就业条款另有执行途径。求职者若怀疑自己因肤色被拒，可以向新设立的平等就业机会委员会提出申诉。 | M01、M05、M26 | 历史背景 | 大学入学冲突发生在立法之前。夜班工人的计件票、欠薪谈判和雇主都是虚构情节，不能把第七编当作工资裁决书。 | S64 |
| H08 | 马尔科姆·X遇刺 | 1965 | 纽约 · 华盛顿高地 | 他出生时叫马尔科姆·利特尔，青年时期因入室盗窃入狱。在狱中，他花了大量时间阅读，开始接触黑人穆斯林的教义。获释后，他把姓氏换成一个字母，用它代表祖先在奴隶贸易中失去、后人已无从查知的非洲姓氏。<br><br>马尔科姆·X曾是“伊斯兰民族”组织最知名的发言人之一，主张黑人掌握自身经济和政治命运，也坚持受到攻击时有权自卫。1964年离开组织后，他出访非洲等地，希望把美国的种族歧视问题带到联合国讨论。<br><br>1965年2月21日，他来到纽约奥杜邦舞厅，准备向自己发起的非裔美国人统一组织发表演讲。台下突然出现争吵，枪手趁乱向台上射击。马尔科姆·X遇害时年仅39岁，妻子和孩子当时也在会场。<br><br>遇刺前几周，他还到过正在争取选民登记权的塞尔玛。金牧师当时被关在狱中，马尔科姆向金的妻子科雷塔解释，白人如果看到黑人还有更激进的选择，或许会更愿意听取金提出的要求。两人在自卫问题上分歧很深，却都关心南方的选票。 | M09 | 历史改编 | Marcus K的经历被迁入New Carthage；游戏阴谋线不等同历史结论。 | S15 |
| H09 | 美国越战升级 | 1965 | 越南 · 岘港等地 | 1954年日内瓦会议后，越南暂以北纬十七度线附近为界，北方由河内的政府控制，南方政府设在西贡。到六十年代初，南越政府既要应付农村地区的游击战，又接连发生政变。美国派来的顾问已随南越部队深入战场。<br><br>美国向南越政府提供军援，希望西贡能靠自己的军队守住南方。1965年初，美军在南越的基地接连遇袭。约翰逊政府决定持续轰炸北越，试图切断通往南方的补给，并迫使河内减少对南方武装的支持。<br><br>3月，美军启动“滚雷行动”。3月8日，约3500名海军陆战队员在岘港登陆，最初任务是保护美军使用的空军基地。几个月内，美军地面部队的任务扩大到主动搜寻和攻击对手，征兵规模也随之扩大。<br><br>保卫基地的范围究竟有多大，很快成了问题。只守着机场围栏，挡不住从远处打来的炮弹。指挥官要求向外巡逻、控制周围村庄和道路，部队越走越远。到当年年底，驻越美军总数已超过十八万，越来越多美国家庭收到亲人的海外军邮。 | M08、M23、M29 | 历史背景 | Leon及地方军工企业为虚构人物与机构。 | S16、S17 |
| H46 | 塞尔玛游行与《投票权法》 | 1965 | 塞尔玛至蒙哥马利 · 华盛顿特区 | 塞尔玛的投票权运动起初集中在县法院门前。邻近小城马里昂发生的一次死亡事件改变了抗议的规模。1965年2月，州警在夜间驱散争取投票权的示威者，黑人青年吉米·李·杰克逊在保护家人时中枪，数日后伤重去世。组织者决定从塞尔玛走到州长办公室所在的城市，当面追问责任。<br><br>在阿拉巴马州塞尔玛，黑人居民去法院登记投票，常被识字测验和办事员的任意刁难挡在门外。1965年3月7日，约600人出发步行前往州府蒙哥马利。刚过埃德蒙·佩特斯桥，队伍就遭到警棍和催泪瓦斯袭击。<br><br>第一次过桥时，走在前排的约翰·刘易斯被打得颅骨骨折。两天后，金牧师带队再次走上桥，祈祷后折返，等待法院处理游行权问题。最后一次出发，队伍沿公路走了五天，沿途在田野里宿营，抵达州议会大厦时已有约两万五千人。<br><br>第一次过桥受袭的那天后来被称作“血腥星期日”。电视画面引发全国抗议，约翰逊总统向国会提出新的投票权法案。8月6日，约翰逊签署《投票权法》，暂停在特定地区使用识字测验等手段，授权联邦派员协助登记，并要求这些地区修改选举规则前先获批准。 | M22、M51、B11 | 历史背景 | 登记资格和实际投票之间仍有距离。游戏借用了选民登记工作的背景，选举联盟与结果均为虚构。 | S65、S66、S106 |
| H47 | 瓦茨事件 | 1965 | 洛杉矶 · 瓦茨区 | 1965年8月11日，加州公路巡警在洛杉矶瓦茨区附近拦下一名涉嫌酒后驾驶的黑人青年马奎特·弗赖。家人和街坊陆续赶到，母亲和兄弟也被捕。围观者对警察用力方式的愤怒，很快蔓延到周围几条街道。<br><br>当时，弗赖的兄弟跑回家通知母亲。等她赶来，原本一次路边检查已经引来大批围观者。警察叫来增援，现场又传开一名孕妇遭到殴打的说法。人群听到的消息真假混杂，后到的人只能看到警察正把一家人押上车。<br><br>接下来的六天里，商店被抢、建筑起火，州政府调来国民警卫队，冲突共造成34人死亡。事后的调查发现，许多居民除了常遭警察粗暴盘查，还面临一道求职难题。工厂离住处很远，公交线路却很难把人送到上班的地方。<br><br>8月17日，金牧师抵达洛杉矶，走访遭到破坏的街区。此前不到两周，他才在华盛顿见证《投票权法》签署。加州许多黑人居民早已有权登记投票，对他们来说，怎样约束当地警察、让孩子毕业后有工可做，同样迫切，却很难靠一部选举法解决。 | M03、M14、M27 | 历史背景 | 这是理解西区警民关系的城市背景。M27的直接导火索来自1968年的另一段历史。 | S67 |
| H69 | 联邦承包商与平等就业行政令 | 1965 | 华盛顿特区 · 白宫 | 1960年代，美国政府把大量工程和生产订单交给私人企业。即使工厂领着联邦合同，黑人求职者仍可能进不了学徒班，或只能留在工资较低的岗位。1965年9月24日，约翰逊总统签署第11246号行政令，把平等就业写进政府采购条件。<br><br>一名工人要取得技术岗位，往往得先进入学徒计划。招工消息如果只在熟人和现有会员之间流传，外面的人连何时可以报名都不知道。等到正式选拔时，企业又可以说没有收到合格申请。行政令因此把招聘广告和参加培训的机会也列入审查范围。<br><br>按当年的命令，承包商要主动确保招聘、培训、升迁和工资待遇不受种族、肤色、宗教或原国籍影响，并允许政府检查有关记录。违反规定的企业可能被取消合同，甚至失去承接新订单的资格。1967年，相关保护扩大到性别。<br><br>执行时，企业还要把告示贴在雇员和求职者看得见的地方，把有关要求转告与自己签有集体合同的工会，并在适用的分包合同中写入相应条款。这样，联邦部门把工程交给总承包商以后，要求仍能传到真正负责招工、支付工资的施工单位。 | M05、M23、M29、B13 | 历史背景 | 这项历史制度帮助理解军工订单与就业的关系。与Simone交涉的企业、合同和欠薪纠纷属于虚构。 | S94 |
| H48 | 反恐惧进军与“黑人权力” | 1966 | 密西西比州 · 格林伍德 | 1966年6月，曾打破密西西比大学入学种族壁垒的詹姆斯·梅雷迪思从孟菲斯出发，计划步行到杰克逊。他想证明黑人可以安全走过南方公路，鼓励沿途居民登记投票。出发第二天，他就被一名白人枪手击伤。<br><br>接力进军的人包括金牧师、种族平等大会的弗洛伊德·麦基西克和学生非暴力协调委员会的卡迈克尔。队伍白天沿公路前进，晚上借教堂或空地开会。有人在自己家门口看到游行经过，才决定和邻居结伴到县里登记，分担独自露面可能招来的报复。<br><br>在格林伍德，刚被警方释放的学生运动领袖斯托克利·卡迈克尔高喊“黑人权力”，人群齐声回应。黑人社区应当怎样掌握选票、组织和领导权，成了这次进军带到全国的争论。<br><br>金担心这个口号会被听成排斥白人盟友，卡迈克尔更在意黑人选民能否自己推举候选人、决定组织经费往哪儿花。争论一路持续到州府。梅雷迪思伤势好转后回到队伍，在杰克逊与成千上万名参加者一起走完了原先打算独自走完的路。 | M09、M12、M13 | 历史背景 | 口号进入公共讨论有自己的时间线。Marcus K遇刺早于这次进军，游戏借用的是几代组织者之间的思想传递。 | S68、S69 |
| H10 | 康普顿咖啡馆骚乱 | 1966 | 旧金山 · 田德隆区 | 1960年代的旧金山田德隆区，许多跨性别者住在只租单间的廉价旅馆。附近的康普顿咖啡馆通宵营业，买一杯咖啡就能和朋友坐一阵子。店方却常叫警察来驱赶顾客，衣着和性别表达都可能成为被捕的缘由。<br><br>同一间餐馆，对店员是要不断翻台的生意，对住在附近的人却兼有客厅的用处。朋友在这里互通哪家旅馆还有空床、谁刚被警察带走的消息。社群青年曾在店外组织抗议，要求店方改变对待他们的方式。<br><br>据亲历者回忆，1966年8月的一个夜晚，警察上前抓人时，一名顾客把咖啡泼向了警察。桌椅被掀翻，冲突延伸到街头。当时报纸几乎没有报道，研究者多年后才从社群刊物和访谈中还原经过，确切日期至今难定。<br><br>历史学者苏珊·斯特赖克追查这段往事时，先在多年后印制的纪念材料里读到了寥寥几句记载。她和合作者再去寻找认识这家店的人，把不同人的记忆与街道、店面的旧影像对照。2005年，纪录片《尖叫的皇后》让更多人听到了当事人的叙述。 | M10 | 历史改编 | 移置到Velvet District，不能与1969年石墙骚乱合并为同一事件。 | S18 |
| H11 | 黑豹党成立 | 1966 | 加利福尼亚州 · 奥克兰 | 第二次世界大战期间，旧金山湾区的船厂吸引大批南方黑人前来工作。战争结束，船厂裁员，新的工业岗位又陆续迁往郊区。许多年轻人在父母当年找到工作的城市长大，毕业时却很难在家附近找到一份同样能养家的工作。<br><br>1966年，奥克兰的黑人居民在租房和求职时屡遭歧视，也常投诉警察在街上随意拦人、动用暴力。曾在梅里特学院求学的休伊·牛顿和鲍比·西尔决定组织一支能在警察拦人时赶到现场的队伍。<br><br>当年10月，两人成立黑豹自卫党，牛顿负责防卫，西尔担任主席。他们写下十项纲领，招募成员学习法律，乘车跟随警车巡逻。居民在街角最先看到的，是一群随身带着法典和枪支、在一旁观察执法的年轻人。<br><br>党徽上的黑豹也有一段来历。阿拉巴马州朗兹县的黑人选民组织独立政党时，曾用黑豹作为选票上的识别标志，让不擅长读写的选民也能辨认自己的候选人。奥克兰的年轻人借用了这幅图案，把一只受到逼迫才奋起反击的动物当作自卫的象征。 | M12 | 历史改编 | PLP为虚构组织，其名称、职务与城市布局不直接照搬真实黑豹党。 | S19、S20 |
| H12 | 黑豹党《十大纲领》 | 1966 | 加利福尼亚州 · 奥克兰 | 1966年，牛顿和西尔给新成立的黑豹自卫党写了一份纲领。每条先写“我们要什么”，再写“我们相信什么”。譬如在教育一项中，他们要求学校讲授黑人自己的历史，让孩子知道自己在美国社会中的处境。<br><br>把这些条文放回当年的街区，就能看出各项要求如何连在一起。一个刚从学校毕业的黑人青年，可能在本地工厂找不到岗位，却很快收到去海外服役的征召。纲领因此把就业和免服兵役分别列出，追问一个在国内得不到保护的人为何要出国作战。<br><br>纲领还要求充分就业、适宜居住的住房、停止警察暴力，并主张黑人被告应由了解其生活环境的同辈组成陪审团。党报把这些要求印出来，街头售报员就有了一份可以逐条向居民解释的政治主张。<br><br>最后一条把土地、面包、住房、教育、衣着、正义与和平列在一起，还提出由黑人居民投票决定自己的政治前途。几年后，党重新修订纲领，把免费医疗单列为一项要求。早期街头巡逻之外，诊所和健康检查也逐渐成为各地分部的日常工作。 | M13 | 历史改编 | M13把十点式纲领写成住户和党员共同讨论的过程。租客的证词与会议表决由游戏创作。 | S21 |
| H13 | 黑豹党早期自卫活动 | 1966—1967 | 奥克兰及东湾 | 在1960年代的奥克兰，黑人居民投诉粗暴执法时，常常只有当事人和警察各执一词。黑豹党成员开车在街区巡逻，看到警车拦下行人或车辆，就停在附近，记下警号和执法经过。<br><br>观察执法的第一道难题是距离。警员可以要求旁人退后，理由往往是有人妨碍公务。巡逻者要设法留在看得见、听得清的位置，同时避免插手逮捕。双方有时当街争论的，正是站在这里看一场盘查究竟算不算违法。<br><br>巡逻者随身带着法典，向被拦下的人解释权利。当时加州法律允许他们在一定条件下公开携带装有子弹的枪支。持枪旁观使街头盘查成了双方都高度戒备的场面，也促使州议员提出新的携枪限制。<br><br>旁观的街坊也能听到双方如何援引法律。过去，被拦下的司机就算想申诉，也未必知道该去哪里找证人。巡逻队让现场多了几双眼睛，却也把每次接近警车都变成了一次冒险。到了1967年春，巡逻队员索性前往州府萨克拉门托，要求在即将改变街头巡逻方式的议案表决前听到他们的声音。 | M14 | 历史改编 | 改编为PLP的公开监督警察执法。 | S20、S22 |
| H49 | 《黑豹》党报创刊 | 1967 | 奥克兰与旧金山 | 1967年4月，北里士满的黑人青年登齐尔·道威尔遭县警枪杀。警方称他当时涉嫌入室盗窃，家属却对枪击经过提出质疑。刚成立不久的黑豹党把家属的疑问印在第一期报纸上，带到街头散发，号召居民参加集会。<br><br>最初的报纸只有几页，版面上列着一连串家属想问警方的问题。附近住户掌握哪些情况，警方的说法和家属见到的伤口能不能对得上？一份报纸就这样同时充当了寻访证人的传单和向执法机关提出质询的公开信。<br><br>后来，《黑豹》成为定期出版的党报。读者能在上面找到本地案件的跟进报道、免费早餐地点和支援被捕者的办法。美术负责人埃默里·道格拉斯用粗线条和大块色彩画出街坊、孩子和警察，许多封底还能单独贴上墙。<br><br>为了在便宜的纸张上印出醒目的画面，道格拉斯把剪下的照片、手画的人物和成片的印刷网点拼在一起，常只用黑色配一种亮色。售报的人站在街头，能和读者当面讨论本期报道。别处的分部也把当地消息寄回编辑部，让一座城市的遭遇出现在另一座城市的报摊上。 | M13、M20、M52、B02 | 历史背景 | 纲领传单、声援材料与停刊前的党报沿用了纸媒组织群众的方式。具体稿件与发行经历为游戏创作。 | S70、S71、S72 |
| H14 | 州议会抗议与《马尔福德法案》 | 1967 | 加利福尼亚州 · 萨克拉门托 | 加州议员唐·马尔福德提出法案，准备限制在公共场所携带装有子弹的枪支。黑豹党认为，这会让他们无法继续以持枪巡逻的方式监督警察。1967年5月2日，鲍比·西尔等人带着枪和声明来到州议会大厦。<br><br>对只在报上读过这件事的人来说，最难理解的一点是，当时公开把枪带在身上，与把枪藏在衣服里，适用的是不同规定。奥克兰的巡逻队正是利用了这一区别。议员们讨论的法案要把限制扩大到街道、车辆等处公开携带的装弹枪支。<br><br>部分成员进入正在开会的众议院议场，记者拍下了现场。抗议让这个成立才半年的奥克兰团体受到全国关注，却没能挡住法案。7月，州长罗纳德·里根签署法案，警方也获得了检查枪支是否装弹的权力。<br><br>当天在议会大厦外，西尔还宣读了一份事先写好的声明，把这次立法同黑人社区遭遇的警察暴力联系起来。现场照片随后登上各地报纸。许多读者第一次知道黑豹党的名字时，看到的就是议场里的长枪，很少有人见过此前在街角查阅法条的巡逻队。 | M15 | 历史改编 | 立法与抗议被移置至虚构州。 | S22 |
| H15 | 休伊·牛顿被捕与“释放休伊”运动 | 1967—1970 | 加利福尼亚州 · 奥克兰 | 1967年10月28日凌晨，奥克兰警员约翰·弗雷拦下黑豹党联合创始人休伊·牛顿驾驶的汽车。另一名警员赶来支援，随后响起枪声。弗雷身亡，另一名警员和牛顿都受了伤。牛顿在医院接受救治时被捕。<br><br>检方以谋杀等罪名起诉牛顿。第一次庭审要解决的一个难题是，那几分钟里究竟谁拿着哪一支枪。赶来支援的警员、附近的目击者和牛顿对先后顺序的记忆无法完全吻合。牛顿腹部中弹，另有证人看到他被人送到医院，几人的说法只能各自补上经过的一部分。<br><br>开庭期间，支持者在法院外集会，举办大型声援活动，募集辩护费用。“释放休伊”的标语和肖像随党报传到各地。1968年，陪审团裁定牛顿犯自愿杀人罪，认定他须对弗雷的死负责，罪名轻于谋杀。辩方随后提出上诉。<br><br>声援运动也改变了黑豹党的规模。西尔等人到各地演讲，原本不认识牛顿的学生和社区组织者开始办集会、卖党报、替当地被捕者联系律师。等到上诉法院重新审查案件时，最初围绕奥克兰一名被告组织起来的声援网络已经跨越东西海岸。 | M20、M21 | 历史改编 | Trey司法经历与Robert继任程序为架空重组。 | S23、S24 |
| H16 | 达历山德罗三世出任市长 | 1967 | 马里兰州 · 巴尔的摩 | 1967年12月5日，巴尔的摩市议会议长托马斯·达历山德罗三世宣誓就任市长。父亲卸任已八年，城市也变了样。许多中产家庭迁往郊区，市内公共住房年久失修，市政府也很难督促房东遵守住房法规。<br><br>市长和市议会议长威廉·谢弗着手把分散在不同机关的住房事务交给一个新部门协调。过去，处理危房投诉的人管不了整片旧区改建的计划。现在，检查出租屋、追究违规房东和安排街区更新的人员终于可以在同一个部门内商议。<br><br>新市长任用更多黑人进入市政府，也主动到黑人社区会见居民。上任仅四个月，马丁·路德·金遇刺，巴尔的摩多处街区爆发动荡。救济受灾家庭、恢复街区商业和重建市民信任，成了这届政府要同时面对的难题。<br><br>动荡平息后，市里有人提议在市中心新建的查尔斯中心办一场街区庆典。反对者担心人群聚集会再生冲突，市长一度准备取消活动。庆典最终照常举行，各街区摆出食物、展示手艺，后来成了年度活动。达历山德罗任满一届后回去做了律师。 | M22 | 原型借鉴 | 市长原型用于职务与政治世代关系，其他故事关系均虚构。 | S11 |
| H24 | 威廉·奥尼尔与FBI线人网络 | 1968—1969 | 伊利诺伊州 · 芝加哥 | 威廉·奥尼尔因涉嫌偷车和冒充联邦人员被捕后，同意替联邦调查局探员罗伊·米切尔提供情报。1968年，他加入芝加哥的黑豹党组织，逐渐取得信任，担任安全工作，负责保护的对象包括弗雷德·汉普顿。<br><br>线人的工作往往很难从党内日常事务中辨认出来。奥尼尔替组织开车、安排警戒，也和其他人一起参加会议。对联络员来说，谁和谁熟悉、哪位负责人在哪里过夜、来访的人通常从哪道门进，比公开演说的内容更有用。<br><br>这份职务让他能够自由出入汉普顿的住所。米切尔根据他提供的情况绘制了公寓平面图，连汉普顿睡在哪个房间、床摆在什么位置也标了出来。1969年12月警方突袭前，图纸已转到地方执法人员手中。这条传递路径后来成为民事诉讼追查的重点。<br><br>多年后，奥尼尔在纪录片《Eyes on the Prize》的访谈中谈到这段双重生活。他回忆了米切尔怎样招募自己，也谈到自己对那名探员的信任。这份口述与幸存者的回忆、联邦调查局的往来文件摆在一起，留下了同一次突袭前后立场迥异的当事人记录。 | M06、M14、M21、M38、M56、M57 | 压缩重排 | Simone与O'Connor的相识提前到1965年。游戏在1972年安排的当面对质及个人结局均为虚构。 | S34、S35、S101 |
| H66 | 克纳委员会报告 | 1968 | 华盛顿特区 · 全国咨询委员会 | 1967年夏，纽瓦克和底特律等城市发生严重骚乱。约翰逊总统任命伊利诺伊州州长奥托·克纳主持调查。委员会派人走访街区，想弄清一次拘捕或一次警察突袭，为什么能在短时间内引发整座城市的动荡。<br><br>在底特律，一次凌晨查处无照酒馆的行动引来围观，等候押送的人越来越多，街上很快挤满居民。在纽瓦克，一名黑人出租车司机被捕，有关他在警局里受到殴打的消息传遍街区。对调查人员来说，两处起点不同，却都涉及居民是否相信警方会如实解释经过。<br><br>1968年公布的报告没有发现统一策划骚乱的证据。调查人员发现，住房隔离让黑人家庭远离工作机会，警民冲突又长期缺少申诉渠道。报告警告美国正走向两个隔离而不平等的社会，建议增加就业和可负担住房，并改革警务。<br><br>委员会还专门批评了新闻界。许多电视观众看到黑人街区的第一个画面就是商店起火，平时的住房纠纷、学校拥挤和求职困难却很少上新闻。报告建议新闻机构雇用更多黑人记者，让他们在没有警车和消防车出现的日子里也到这些街区采访。 | M03、M22、M27、M35、M43、B08 | 历史背景 | 报告提供理解城市结构性矛盾的材料，不能为西区的具体犯罪、地下交易或轰炸提供证明。 | S91 |
| H17 | 孟菲斯环卫工人罢工 | 1968 | 田纳西州 · 孟菲斯 | 孟菲斯的垃圾收运工每天要把沉重的桶扛到车旁，腐烂的汁水常顺着衣领流进背心。天气恶劣、车辆出故障都可能让黑人临时工少拿一天的工钱。早在1966年，工人就曾试图罢工，那次很少有教会和社区领袖愿意公开支持。<br><br>1968年2月1日，孟菲斯两名黑人环卫工人埃科尔·科尔和罗伯特·沃克躲进垃圾车后斗避雨。压缩装置意外启动，两人被压死。十多天后，约1300名工人停工，要求安全的设备、足以养家的工资和集体谈判权。<br><br>这一次，死亡事故让家属、当地牧师和学生都加入了纠察线。警察用刺激性喷剂驱赶前往市政厅的游行者，更激起黑人社区的愤怒。教堂成了筹集生活费、分发食物和讨论行动的地方，使失去工资的家庭得以坚持两个多月。<br><br>市长拒绝承认工会。工人胸前挂着写有“I AM A MAN”（我是一个人）的牌子走上街头，金牧师赶来声援。他遇刺后，妻子科雷塔带领数万人继续游行。4月16日，劳资双方达成协议，工会获得承认，工人争取到了加薪。 | M26 | 历史改编 | 工人罢工与Kingwood来访形成因果前置。 | S25 |
| H18 | 马丁·路德·金遇刺 | 1968 | 孟菲斯 · 洛林汽车旅馆 | 1968年3月，马丁·路德·金在孟菲斯带领环卫工人游行，途中发生冲突，队伍被迫解散。为组织一次和平游行，他在4月初重返当地。3日晚，他冒着暴风雨来到教堂，发表了“我已登上山巅”的演讲。<br><br>那晚，挤满梅森圣殿的听众听到金回顾自己曾经遭到的袭击。他还谈了一件很具体的事，请大家看看手里那一点购物的钱正流向哪些公司。只要成千上万的家庭一起改变购买习惯，拒绝公平对待黑人员工的企业就会感到压力。<br><br>4月4日傍晚，金走上洛林汽车旅馆二楼阳台，准备外出赴晚餐，一发子弹击中了他。他在医院去世，年仅39岁。美国各地举行悼念活动，华盛顿、芝加哥和巴尔的摩等城市接连发生纵火、抢掠和警民冲突。<br><br>四天后，科雷塔·斯科特·金带着孩子走在孟菲斯游行队伍前面，人们沉默地沿街前进，继续为环卫工人争取协议。次日，亚特兰大的送葬队伍跟在一辆骡车后面。车上载着金的灵柩，简朴的农用车也让送葬者想起他生前正在筹备的贫民运动。 | M27 | 历史改编 | Kingwood死亡及城市反应改编；不能声称游戏阴谋是史实。 | S26 |
| H67 | 首都动荡与第11403号行政令 | 1968 | 华盛顿特区 | 1968年4月4日晚，金牧师遇刺的消息传到华盛顿。人们从第十四街和U街交叉口附近出发，请沿街店铺停业致哀。随后有人砸破橱窗，抢掠和纵火蔓延到其他商业街。消防队忙于多处扑火，市警难以控制局面。<br><br>首都的处境还有一层特殊之处。这里既有成片的居民住房和街坊赖以谋生的小商店，也分布着联邦机关、外国使馆和国际组织。火势沿商业街扩散时，政府既要照顾撤离住户和伤员，也得保证这些机构有人守卫、还能继续办公。<br><br>次日，约翰逊总统先发布公告，要求参与暴力的人群散去，随后签署第11403号行政令，授权国防部长调动军队协助恢复华盛顿都会区的秩序。居民很快在街口见到武装军人，宵禁也改变了他们出门、上班和购买食物的时间。<br><br>命令允许国防部长动用现役部队，并把陆军和空军国民警卫队的单位或个人调入联邦现役。军队可以在数日内守住路口，商店烧毁后留下的空地却存在了很久。对第十四街一带的家庭，原来走几分钟就能到的药房和食品店，有些多年也没有重新开门。 | M27、B05、B18、B19 | 历史背景 | 这是联邦介入城市危机的一例。虚构总统拒绝承认临时政权、下令干预新迦太基的情节没有照搬这份命令。 | S92 |
| H50 | 奥克兰交火与鲍比·赫顿之死 | 1968 | 加利福尼亚州 · 奥克兰 | 在奥克兰的黑豹党成员中，大家常把赫顿叫作“小鲍比”，也借此和主席鲍比·西尔区别开来。他十六岁就加入刚刚成立的组织，跟着年长的成员巡逻，也参加过前一年在加州议会大厦举行的携枪抗议，因而有过被警方拘捕的经历。<br><br>1968年4月6日晚，金牧师遇刺刚过两天，奥克兰警察与一群黑豹党成员发生交火。17岁的鲍比·赫顿和党的宣传负责人埃尔德里奇·克利弗躲进一栋房屋的地下室。警察包围了房屋。两人走出地下室时究竟发生了什么，后来成了争议的焦点。<br><br>克利弗受伤被捕，赫顿被警察开枪打死。警方称赫顿试图逃跑，克利弗则说他已经放下武器、举手投降。赫顿是创党后最早加入的成员之一。他的追悼会吸引了大批居民，要求查明警方为何开枪的呼声也传到全国。<br><br>4月12日，前来送别赫顿的人先在伯克利的教堂聚集，随后赶往奥克兰梅里特湖附近的阿拉米达县法院。电视台的现场影像里，既有演员马龙·白兰度的发言，也有当地居民和鲍比·西尔面对人群、要求追究枪击责任的画面。 | M27、M28、M31 | 原型借鉴 | 真实交火发生在奥克兰街区。Simone和Ed袭击西区警察局、事后追责与家属回访都是虚构，不能据此还原真实交火经过。 | S73、S49、S74、S107 |
| H51 | 《公平住房法》签署 | 1968 | 华盛顿特区 · 白宫 | 1960年代，黑人家庭即使付得起房租，也可能在看房时被告知房子“刚租出去”，白人随后询问却仍能入住。民权团体长期要求国会制止这类歧视，相关法案一再受阻。金牧师遇刺后，众议院加快了表决。<br><br>早在联邦立法前，芝加哥的活动者就用成对看房的办法揭示这种差别。条件相近的黑人和白人分别走进同一家地产中介，把得到的房源和报价记下来再作对照。原本只发生在柜台两侧、事后很难查证的谈话，就有了可以相互印证的记录。<br><br>1968年4月11日，约翰逊签署《民权法》，其中第八编称为《公平住房法》。它分阶段禁止在住房销售、出租和贷款中因种族、肤色、宗教或原国籍区别对待申请人。租客可以投诉或起诉，但要证明一次拒租出于歧视，仍很困难。<br><br>合同签订以前，歧视还可能藏在推荐房源的过程中。经纪人给黑人家庭看的全是黑人街区的房子，给白人家庭的清单却列着另一批地址。即使双方都顺利租到了房，这样的引导也会让孩子继续进入彼此隔离的学校，让一个家庭很难搬到工作地点附近。 | M11、M35、M53、B13 | 历史背景 | 互助住所早于该法。重建合约、房屋修缮和共有产权是游戏对住房问题的进一步演绎。 | S75 |
| H52 | 贫民运动与“复活城” | 1968 | 华盛顿特区 · 国家广场 | 马丁·路德·金晚年筹划了一场由贫困家庭亲自参与的长期抗议，希望有工作的穷人能拿到足够的工资，找不到工作的人也有基本收入。金遇刺后，拉尔夫·阿伯内西接手组织，各地参加者乘车队前往华盛顿。<br><br>组织者找到的同行者里，有密西西比河三角洲的黑人农户、来自西南部的墨西哥裔劳动者、原住民代表，也有阿巴拉契亚山区的贫困白人。有人失去租种多年的土地，有人一年里只有收获季才有收入。把这些家庭带到首都，首先得解决路费、食宿和孩子的照料。<br><br>1968年5月，人们在林肯纪念堂附近搭起木板棚，给这座临时聚落取名“复活城”。居民白天分头到政府部门陈情，晚上回到营地。连日大雨让营地陷入泥泞。6月，许可到期，警方清场，保障就业和收入的核心要求仍未实现。<br><br>营地留下的成果中，有一项和每天吃饭直接相关。运动促使约二百个县取得领取联邦剩余食品的资格。多年后再看当时的照片，营地里既有要求国会立法的标语，也能看到临时搭起的食堂、晾晒的衣物和走在木板便道上的孩子。 | M26、M62、B04、B05、B06 | 历史背景 | 营地中的跨群体动员与生活压力为终章提供参照。Leon领导的进军还借用了另两代老兵的行动。 | S76 |
| H19 | 罗伯特·肯尼迪遇刺 | 1968 | 洛杉矶 · 大使酒店 | 1968年，越南战争让民主党内部严重分裂。曾任司法部长的纽约州参议员罗伯特·肯尼迪加入总统提名角逐，把结束战争和改善贫困家庭生活列为竞选重点。6月4日，他赢下了人口大州加利福尼亚的初选。<br><br>从宣布参选到赢下加州，这场竞选只持续了两个多月。肯尼迪跑到农业区声援农场工人，走进城市贫困街区，也向反战学生争取支持。加州初选的主要对手尤金·麦卡锡同样反对越战，两人要争取的是许多原本就对本党政府失望的选民。<br><br>6月5日凌晨，肯尼迪在洛杉矶大使酒店向支持者致谢，随后穿过厨房通道去见记者。近距离响起的枪声击中他和数名旁人。肯尼迪于6月6日去世，距他哥哥约翰遇刺不到五年。民主党失去了一位仍在争夺提名的主要候选人。<br><br>悼念仪式结束后，一列专车载着灵柩从纽约驶往华盛顿。铁路沿线站满前来告别的家庭，有人举着手写的纸牌，也有人穿着工作服站在厂房外。列车一路缓行，抵达时天色已晚，肯尼迪最终在阿灵顿国家公墓哥哥的墓地附近下葬。 | M30 | 历史改编 | Robert F. Kessler借鉴了肯尼迪的竞选经历。列车上的请愿、家族关系和街区来信属于虚构。 | S27、S28 |
| H53 | 克利弗出逃与海外流亡 | 1968—1975 | 美国、古巴、阿尔及利亚等地 | 1968年4月奥克兰交火后，正在假释期的埃尔德里奇·克利弗受伤被捕。他一度获准在外等候处理，还代表和平与自由党参加总统选举。11月，面临重新入狱的命令，他秘密离开美国，先到了古巴。<br><br>他一离开，党内外许多原有安排都得重新维系。克利弗在入狱期间写下的文章结集为《Soul on Ice》后，已让他成为全国知名作家。过去他可以亲自登上大学讲台、面对电视记者发言，现在美国的听众要靠跨洋电话、录音和党报才能听到他的声音。<br><br>克利弗后来在阿尔及利亚首都阿尔及尔组织黑豹党国际分部，接待流亡者，与各国解放运动保持联系。1971年，他和留在奥克兰的牛顿公开决裂，随后又辗转前往法国。1975年，克利弗回到美国，面对延宕多年的刑事诉讼。<br><br>国际分部给到访的美国活动者提供了见面和落脚的地方，却也面临经费、居留身份和东道国政策的限制。妻子凯瑟琳·克利弗本来就负责黑豹党的联络工作，流亡期间还要辗转安排一家人的生活。他们在海外养育孩子，等到回国时，奥克兰的组织已换了领导人。 | M28、M31、M32、M34、M36、M49、E02 | 原型借鉴 | Ed流亡古巴借用了这一经历。追查国内关系导致Blackwood遭轰炸、Simone接管地下生意，均为游戏另写的因果。 | S49、S74 |
| H20 | 美国总统选举 | 1968 | 美国 · 总统选举 | 约翰逊宣布放弃连任后，民主党推举副总统休伯特·汉弗莱参选。共和党候选人理查德·尼克松承诺恢复社会秩序、争取结束越战。主张维持种族隔离的前阿拉巴马州州长乔治·华莱士则以第三党候选人身份参选。<br><br>华莱士的竞选给选举带来一种可能。假如他拿下足够多的南方州，使另外两人都得不到过半数的选举人票，总统就要交由众议院选出。届时各州代表团每州只有一票，手握几个州支持的第三党也可能影响最终人选。<br><br>11月5日投票，尼克松在全国普选中只以微弱优势领先汉弗莱。但总统胜负取决于各州产生的选举人票。尼克松拿到301票，超过当选所需的270票，汉弗莱获191票，华莱士获46票。尼克松于次年1月就职。<br><br>华莱士最终赢下阿拉巴马、阿肯色、乔治亚、路易斯安那和密西西比五州，还得到一名原应支持尼克松的北卡罗来纳州选举人投来的一票。汉弗莱在北方一些工业州表现强劲，尼克松却在加州、伊利诺伊和俄亥俄等大州积累了足够优势。 | M31 | 历史背景 | Noland胜选，1969年就任；Whitmore参选不等同与Hale的行政隶属。 | S29、S30 |
| H28 | 黑豹党免费医疗计划 | 1969—1970年代 | 美国 · 各地分部 | 对许多黑人家庭来说，看病既要付得起医药费，又要设法找到愿意认真接诊的医生。1960年代末，黑豹党各地分部陆续开设免费诊所，向社区募集场地和设备，邀请医生、护士和医学生轮流值班。<br><br>诊所要解决的第一道难题往往出现在候诊室。有人白天请不到假，有人听不懂医生刚才说的病名，也有人拿着转诊单却不知道下一站该找谁。社区志愿者熟悉附近家庭的处境，能在医护人员离开轮班岗位后继续帮忙联系。<br><br>受过训练的居民协助登记、量血压和安排转诊。部分分部还把检测带到街头，帮助居民了解镰状细胞病。这种遗传性血液病会引发剧痛和贫血，当时许多家庭连自己是否携带相关基因都无从得知。<br><br>筛查也带来一个容易弄错的问题。只从父母一方遗传到有关基因的人，通常不会出现典型症状，结果却可能被误读成已经患病。向本人和家属解释检测结果、让需要进一步检查的人找到医生，和取得一份血样同样重要。 | M18、M53 | 提前移置 | M18的社区诊所被提前；M53扩展为虚构共同体体系。 | S08、S40、S31 |
| H21 | 黑豹党免费早餐计划 | 1969起 | 奥克兰 · 圣奥古斯丁教堂 | 奥克兰一些孩子饿着肚子上学，很难集中精神听完上午的课。1969年1月，黑豹党在圣奥古斯丁教堂开设免费早餐点。教区居民露丝·贝克福德等人帮忙安排厨房工作，党员到附近商铺募集鸡蛋、面包和牛奶。<br><br>教堂牧师允许志愿者使用厨房和餐厅，熟悉社区的妇女则知道该去找哪些家长。要让人放心把孩子送来，先得让家长看到谁在做饭、餐具怎样清洗、孩子吃完能不能准时到校。开伙头几天只有少数孩子来，志愿者便走访附近住户介绍情况。<br><br>天刚亮，志愿者就要备餐、摆桌，赶在上课铃响前让孩子们吃饱，再收拾场地。消息靠家长口耳相传，来吃饭的孩子很快多了起来。各地分部也开始向教会借场地，让居民每天都能参与这项工作。<br><br>开设一个早餐点相对容易，每周五天都能端出热饭就困难得多。捐来的食材有时只够用几天，厨房需要定时补货，前一天负责上街售报的人第二天还得早起。社区商家能否定期供货、教堂能否每天按时开门，直接决定了这张早餐桌能摆上几个星期，还是能维持一整个学期。 | M16、M17 | 提前移置 | 游戏黄金时代将项目提前至1966—1967年。 | S31、S08、S32 |
| H54 | 卡特与哈金斯在洛杉矶遇害 | 1969 | 洛杉矶 · 加州大学洛杉矶分校 | 卡特原来是洛杉矶街头帮派的领头人，在狱中接触政治读物，出狱后利用早年的街区关系招募成员。哈金斯从东海岸来到加州，和妻子埃丽卡一起投身黑豹党。两人在校内争取黑人学生的权益，也在校外筹建南加州分部。<br><br>1960年代末，加州大学洛杉矶分校的黑人学生争取开设专门研究非裔美国人历史和文化的机构。新中心该由谁主持，关系到学生在课程和聘任上能有多大发言权。黑豹党与另一个黑人组织“我们”（US）支持不同人选。<br><br>1969年1月17日，黑人学生在坎贝尔楼开会，双方的争执升级为枪击。黑豹党南加州分部负责人阿尔普伦蒂斯·“邦奇”·卡特和约翰·哈金斯遇害。洛杉矶分部一天内失去两名骨干，校方后来在事发教室外设牌纪念两人。<br><br>两人遇害后，埃丽卡带着刚出生不久的女儿返回东部，在纽黑文参与当地分部的组织工作。同一年她又因拉克利命案遭到羁押，母女被迫分离。后来她在奥克兰办学时，许多学生也来自父母被捕、突然失去日常照料的家庭。 | M38、M39、M60 | 历史背景 | 这场悼念的历史背景独立于芝加哥突袭。Franklin的直接原型仍是汉普顿，两案的责任不能混写。 | S77、S78 |
| H22 | 彩虹联盟 | 1969 | 伊利诺伊州 · 芝加哥 | 1960年代末，芝加哥的旧区改造让不少低收入家庭面临搬迁。林肯公园的波多黎各裔居民担心租不起翻修后的房子，北区从阿巴拉契亚山区迁来的贫困白人也在为房租发愁。不同街区的组织此前很少一起行动。<br><br>最早牵线的人中有黑豹党组织者鲍勃·李。他和青年爱国者的成员在一次社区会议上相遇。后者有些人穿着带南方邦联旗图案的衣服，在许多黑人眼里，那是维护奴隶制和种族隔离的标志。双方先得弄清，彼此是否愿意站到同一个会场里说话。<br><br>1969年春，弗雷德·汉普顿等人推动伊利诺伊州黑豹党、青年领主组织和青年爱国者结成“彩虹联盟”。各团体保留自己的组织和标志，互相出席集会，声援彼此反对强制迁离、要求改善医疗和制止警察暴力的行动。<br><br>合作时，各组织把熟悉本地情况的人推到前面。青年领主的何塞·希门尼斯能讲清楚林肯公园哪批房屋即将被拆，北区居民则能指出哪里缺少看病的地方。联合记者会上，这些原本只在各自街区听得见的诉求，第一次被许多人当成同一座城市的问题来听。 | M37 | 历史改编 | 跨族裔组织经验被重组成联合人民阵线UPF。 | S33、S96、S100 |
| H55 | 纽约“黑豹二十一人案” | 1969—1971 | 纽约 · 曼哈顿 | 1969年4月，纽约检方起诉21名黑豹党成员，指控他们密谋炸毁警察局、百货商店等目标。法官开出高额保释金，许多人在正式开庭前已被关押数月。家属和支持者四处筹款，争取让被告在庭外准备辩护。<br><br>起诉书罗列了多处可能遭到袭击的地点，案件因而在开庭前就引起广泛关注。可是证明有人谈论过一处建筑，和证明几个特定的人已经同意一起把它炸毁，中间还隔着一段距离。每次会议有哪些人在场、是谁提供了器材，都影响对指控的判断。<br><br>庭审中，辩方反复盘问打入组织的卧底警员，追问袭击方案是谁先提出来的、谁推动了准备工作。1971年5月，陪审团裁定实际受审的13人全部罪名不成立。案名中的“二十一人”沿用了最初起诉书上的人数。<br><br>被告之一阿费妮·沙库尔选择为自己辩护。她在羁押期间准备案件，又在法庭上亲自向证人发问。宣判时她已有身孕，获释后不久生下儿子，也就是日后的说唱歌手图帕克·沙库尔。这场审判留给她的，除了无罪裁决，还有两年间不断被打断的家庭生活。 | M41、B01、B02、E05 | 历史背景 | 大规模起诉与庭审压力为司法路线提供背景。纽约案和纽黑文案的指控、被告及结果各不相同。 | S79 |
| H25 | 亚历克斯·拉克利谋杀案 | 1969 | 康涅狄格州 · 纽黑文及米德尔菲尔德 | 1969年春，黑豹党各地分部常有成员被捕，警方有时甚至事先就知道会议地点。联邦调查局确实在组织内安插了线人，也曾设法让成员互相怀疑。可一旦有人被同伴指为告密者，他几乎没有机会查阅所谓证据，更没有独立的听证程序来澄清指控。<br><br>1969年5月，19岁的黑豹党成员亚历克斯·拉克利来到纽黑文。几名同伴怀疑他替警方提供情报，把他关在一处住宅内，反复审问并施以酷刑。这项怀疑始终没有得到证实，审问的部分过程却被录了下来。<br><br>拉克利随后被带到米德尔菲尔德附近的偏僻地带，遭枪杀后被弃尸。警方找到遗体，调查牵出多名参与者。两名认罪者转为控方证人，他们关于谁在场、谁下令杀人的说法，后来成为法庭上争论最激烈的问题。<br><br>案卷中反复出现三个名字。沃伦·金布罗是拘禁地点的住户，乔治·萨姆斯在审问中扮演了主要角色，朗尼·麦克卢卡斯也被卷入最后的杀人经过。三人后来都获刑。至于萨姆斯声称自己从上级得到命令的说法，另一场审判没有作出有罪裁决。 | M40 | 历史改编 | 体现党内真实犯罪及错误线人指控，不把一切责任转移给FBI。 | S36、S37 |
| H26 | 纽黑文黑豹党审判 | 1969—1971 | 康涅狄格州 · 纽黑文 | 1969年，十九岁的亚历克斯·拉克利被同伴怀疑是警方线人，遭到拘禁和杀害。案发后，检方指控曾到纽黑文演讲的黑豹党主席鲍比·西尔下令杀人，当地负责人埃丽卡·哈金斯也被起诉。辩方质疑，已经认罪的证人可能为了减轻自己的刑罚，把责任推给其他人。<br><br>案件引发的争论很快超出了法庭。耶鲁大学校长金曼·布鲁斯特公开表示，自己怀疑一名黑人革命者能否在美国得到公正审判。支持者把这句话当成对司法偏见的质疑，反对者则担心校长的表态会影响还没有选出的陪审员。<br><br>1970年五一前后，大批声援者涌进纽黑文。学生把宿舍和食堂向远道而来的示威者开放，街头却有国民警卫队待命。等到庭审正式展开，摄影记者又被挡在法庭外。留给公众的许多室内画面，来自坐在旁听席上、赶在休庭时把速写交给媒体的画家。<br><br>案件分开审理，三名被告最终获刑。1971年，审理西尔和哈金斯案的陪审团无法达成一致，法官宣布审判无效，随后撤销了对两人的指控。 | M41、M50 | 压缩重排 | Robert的司法危机还借用了芝加哥审判的经历。两地案件的案由与被告并不相同。 | S38、S37 |
| H27 | 石墙骚乱 | 1969 | 纽约 · 格林尼治村 | 1960年代的纽约，同性恋者能公开相聚、跳舞的地方很少。格林尼治村的石墙酒吧没有合法酒牌，警察经常上门搜查，顾客会被查证件、带上警车，还可能因为身份曝光而失去工作或住所。<br><br>1969年6月28日凌晨，警方再次突袭。店里原本灯光昏暗，警察进门后便亮起白灯、关掉音乐，把人分开检查。等在外面的顾客看着同伴一个个被押出来，开始朝警察喝倒彩。有人向警车投掷硬币和瓶子，几名警察一度退回酒吧里，等候增援赶到。<br><br>街边停下看热闹的人越聚越多。赶来的防暴警察排成一线，沿克里斯托弗街向前推进。熟悉小街和岔路的示威者散开后，又从另一端绕回来。随后的几个夜晚，附近仍有人前来聚集，抗议平日的警察骚扰。<br><br>事后几周，参加抗议的人在街头散发传单，组织讨论，成立了同性恋解放阵线等团体。一年后，纽约等城市举行纪念游行。纽约的组织者决定在白天公开走过曼哈顿，让平时只能在深夜酒吧里见面的人和朋友、伴侣一起穿过市区。纽约的队伍最后走到了中央公园。 | M44 | 历史改编 | 角色借鉴运动组织者；不认定某位历史人物发起了第一击。 | S39 |
| H56 | 芝加哥八人审判与西尔分案 | 1969—1970 | 伊利诺伊州 · 芝加哥 | 1968年民主党全国代表大会在芝加哥举行，场外反战示威者与警方发生激烈冲突。次年，联邦检方把来自不同组织的八人列为共同被告，指控他们串谋煽动骚乱。黑豹党主席鲍比·西尔只曾短暂停留，也在被告席上。<br><br>起诉所依据的新联邦法律，允许检方追究怀着煽动骚乱的目的跨州旅行等行为。庭上，检方把各人去芝加哥前的演说和筹备活动串在一起。辩方则指出，几批人连抗议方式都谈不拢，有人要办音乐节，有人打算带队游行，还有人是临时赶去演讲的。<br><br>西尔的律师因病无法到庭，法官拒绝延期，也不准他自行辩护。西尔不断起身抗议，法官命人把他绑在椅子上、堵住嘴。数日后，他的案件被分出，余下的审判遂称“芝加哥七人案”。西尔因藐视法庭所受的判决后来被推翻。<br><br>余下七人都获判串谋罪不成立，其中五人仍因各自跨州煽动骚乱的指控获刑。上诉法院后来推翻这些判决，指出原审法官在调查候选陪审员可能存在的偏见等方面犯了错误。这也是为什么同一场审判的报道里，会同时出现七人无罪和五人获刑的消息。 | M41、M50、B01 | 历史背景 | Robert经历的两轮司法危机融合了芝加哥与纽黑文的材料。真实的两起案件并非同一审判的前后两阶段。 | S80 |
| H23 | 弗雷德·汉普顿与马克·克拉克遇害 | 1969 | 芝加哥 · 西区 | 在芝加哥西门罗街的一套公寓里，经常有外地来的黑豹党成员借宿。伊利诺伊州分部的汉普顿白天忙于组织免费早餐、联系别的街区共同开展活动。1969年12月3日晚，来自皮奥里亚的马克·克拉克等人也留了下来，屋里一共有九个人。<br><br>1969年12月4日凌晨，隶属库克县州检察官办公室的警员持搜查令进入这套公寓，搜查武器。枪声过后，守在前屋的马克·克拉克和卧室里的弗雷德·汉普顿死亡。汉普顿当时只有21岁。<br><br>枪击时，汉普顿的未婚妻黛博拉·约翰逊就躺在他身旁，离分娩只剩几个星期。她后来讲述，枪声从前屋一路逼近卧室，汉普顿却始终没有清醒过来。她被带离房间后又听到枪响。幸存的七人被警方带走，一度还要面对袭警等刑事指控。<br><br>警方起初称双方激烈交火。幸存者把公寓向公众开放，让人们亲眼看墙上的弹孔。后来的弹道调查显示，绝大多数子弹由警方射出。遇难者家属和幸存者追诉多年，1982年与联邦、县和市政府达成民事和解。 | M38、M39 | 历史改编 | Franklin的职务与影响范围经重设；O'Connor线延后揭示。 | S34、S35、S101 |
| H31 | STAR互助住房 | 1970起 | 纽约 · 东村 | 1970年前后，纽约一些跨性别青年因家庭排斥或找不到工作而露宿街头。西尔维娅·里维拉和玛莎·P.约翰逊也有过无家可归的经历。她们成立了简称STAR的互助组织，先从给年轻人找一个能过夜的地方做起。<br><br>找到固定住址以前，青年们甚至把停在街边的货车车厢当过临时宿舍。车子随时可能被开走，人也就又得回到街头。对没有钱付旅馆押金、在一般收容机构又可能遭到排斥的青年，一扇知道今晚还能打开的门格外要紧。<br><br>两人在东村东二街租下破旧的住所，和住进来的年轻人一起清扫、修整房间，四处筹措房租和食物。这里被叫作“STAR之家”。欠租最终让大家失去了这处住所，但同伴一起生活、分担照护的办法被后来的互助团体沿用。<br><br>里维拉后来回忆，东二街的住处只有四个房间，有时挤着二十来个人，房东断电后大家就点蜡烛过夜。二十多年后，布鲁克林又有两位活动者借鉴这段经历开设“跨性别者之家”。晚年的里维拉自己也住了进去，直到生命的最后几年。 | M11、M44 | 提前移置 | M11借用后来互助住房的实践，不声称STAR在1966年已成立。 | S45、S46 |
| H68 | 尼克松宣布柬埔寨军事行动 | 1970 | 华盛顿特区 · 电视讲话 | 尼克松上任后承诺逐步撤回驻越美军，让南越军队承担更多作战任务。1970年4月30日晚，他却站在一幅地图前告诉电视观众，美军将越过南越边界，进入邻国柬埔寨，攻击北越和越南南方民族解放阵线的基地。<br><br>十天以前，尼克松刚在另一次讲话中说，接下来一年要再撤出十五万名美军。地图上，柬埔寨边境有几处向南越腹地突出的地带，离西贡并不远。北越部队可以在这里存放物资，越过边界作战，再退回美军地面部队通常不会追入的地区。<br><br>尼克松解释，越境摧毁补给站和指挥设施，可以保护正在撤离的美军。许多美国人听到的却是战场又扩大了。反战集会迅速席卷高校。四天后，俄亥俄州国民警卫队在肯特州立大学开枪，打死四名学生。<br><br>电视观众当晚还不知道，美军此前已经秘密轰炸柬埔寨境内的目标一年多。现在地面部队也跨过边界，国会议员开始追问，总统在没有重新取得国会授权的情况下能把战事扩大到哪里。撤军时间表和作战的地理范围，成了两件必须分开回答的事。 | M45、B18 | 历史背景 | M45沿用战争扩大引发校园抗议的背景。B18借用电视讲话的传播形式，讲话内容与对象完全不同。 | S93、S41、S108 |
| H29 | 肯特大学枪击事件 | 1970 | 俄亥俄州 · 肯特州立大学 | 尼克松宣布美军进入柬埔寨后，俄亥俄州肯特州立大学学生连续示威。校园内一座预备军官训练团大楼起火，州长调来国民警卫队。1970年5月4日中午，学生仍在校内草坪上集会，警卫队施放催泪瓦斯驱散人群。<br><br>山坡下面，学生散布在操场、道路和停车场之间。警卫队越过山脊后，走到一块部分被铁丝网围住的运动场上，前进的路受到阻挡。有人向队伍扔石块，部分队员跪下，举枪朝向停车场，随后又起身往回走。<br><br>队员们沿原路折返。接近坡顶时，部分队员突然转身开枪。短短约13秒，四名学生死亡、九人受伤，其中有人只是路过，正赶去上课。消息传开后，全美数百所高校的学生加入罢课。<br><br>四名死者是艾莉森·克劳斯、杰弗里·米勒、桑德拉·朔伊尔和威廉·施罗德。米勒倒在停车场附近，一名少女跪在他身旁张开双臂，学生摄影记者约翰·菲洛拍下这一幕。照片传遍报纸，许多远离校园的家庭由此第一次直面当天的死伤。 | M45 | 历史改编 | 真实事件发生于5月4日，俄亥俄州国民警卫队致4人死亡；Hargrove及其思想为虚构。 | S04、S41、S102 |
| H57 | 杰克逊州立学院枪击 | 1970 | 密西西比州 · 杰克逊州立学院 | 一条市区公路穿过密西西比州以黑人学生为主的杰克逊州立学院，过往司机对学生的种族辱骂常引发冲突。1970年5月14日晚，校园附近有车辆起火。消防员到场后，市警和州公路巡警也沿路进入校园。<br><br>15日凌晨，警员朝亚历山大女生宿舍一带开火约半分钟。警方声称楼里有狙击手，现场证人的说法并不一致。大学生菲利普·吉布斯和下班途经校园的中学生詹姆斯·格林被打死，另有12人受伤。宿舍外墙至今留有弹痕。<br><br>幸存者回忆，枪响前，一部分学生还在宿舍门前的草地上。枪响后，有人向图书馆前的树木跑去，更多人挤向宿舍入口。朝向林奇街一侧的窗玻璃被打碎，退进楼里的学生还得设法把倒在门外的伤者拖到里面。<br><br>吉布斯二十一岁，正在读大学三年级，打算将来学法律。家里已有一个孩子，妻子又怀了孕。格林只有十七岁，倒在街对面的餐厅前。后来，学校把连接宿舍和校园绿地的步道以两人的姓氏命名，学生每天从这里走去教室，路旁就是当年的枪击地点。 | M45、M46 | 历史背景 | 与肯特州立大学相隔十一天，开枪机构和死伤者不同。M45标题中的四名死者取自肯特，未合并两校人数。 | S81 |
| H30 | 安吉拉·戴维斯案 | 1970—1972 | 加利福尼亚州 · 马林县及圣何塞 | 戴维斯在加州大学洛杉矶分校教哲学，因加入美国共产党，早已和校方就聘任问题发生争执。她还积极声援被称作“索莱达三人”的三名囚犯。他们被控在监狱里杀害狱警，其中一人乔治·杰克逊，正是后来闯进法庭的乔纳森·杰克逊的哥哥。<br><br>1970年8月，乔纳森·杰克逊持枪闯入加州马林县法院，劫持法官等人，试图为在押的哥哥争取获释。逃离时发生交火，法官和杰克逊等四人死亡。案中数件枪械由大学教师、政治活动家安吉拉·戴维斯购买。<br><br>案发后，联邦调查局把戴维斯列入十大通缉犯名单。随着印有她头像的海报传到海外，要求释放她的信件、明信片也涌向美国。进到法庭里，双方却必须把争论落到十分具体的问题上。她买过枪，能否由此推断她知道有人要把枪带进法院？<br><br>戴维斯当时不在法院，检方仍以她参与策划为由，控告她谋杀、绑架和共谋。她在纽约被捕后，各国出现要求释放她的声援活动。1972年6月，圣何塞的陪审团审理了枪械来源和她是否知情等证据，裁定三项罪名均不成立。 | M46 | 历史改编 | Audrey为独立盟友，不因原型关系自动成为中央委员。 | S42、S43、S44 |
| H32 | 牛顿原判被推翻与保释 | 1970 | 加利福尼亚州 · 奥克兰 | 1967年，奥克兰警员弗雷在一次拦车检查中遭枪击身亡。被定罪的黑豹党领袖休伊·牛顿说，自己腹部中枪后，有一段时间的记忆完全空白。医生出庭解释，重伤可能使人在失去意识时仍有动作。原审法官却没告诉陪审员，若牛顿确实因伤失去意识，就可能免负刑事责任。<br><br>当时法庭已经听取了好几种可能的解释。陪审员可以考虑牛顿是否有意开枪，也可以考虑他是否出于自卫。辩方提出的失去意识却是另一个问题。一个人即使还能站立、移动，甚至扣动扳机，也未必清楚自己正在做什么。<br><br>1970年5月，加州上诉法院认定这项遗漏可能影响裁决，推翻了牛顿的自愿杀人罪判决。8月5日，牛顿交保走出监狱，门外挤满支持者。案件还要重审。此后两次庭审，陪审团都未能达成一致，检方最终撤诉。<br><br>这场官司拖了四年。回头看，关键在于上诉法院审查的是陪审团作决定以前听到了哪些法律解释。法官没有替陪审员认定牛顿当时一定失去了意识，也没有重建每一发子弹的来路。所以，就在支持者到监狱门口迎接牛顿的那一天，辩护团队仍得考虑怎样筹措下一场审判的费用。 | M47 | 历史改编 | Trey获释时，Evelyn正协调公开事务，Simone掌握Ed留下的地下势力。国内权力重组为虚构。 | S23、S24、S103 |
| H33 | 牛顿支持同性恋及妇女解放 | 1970 | 美国 · 黑豹党公开信 | 1970年，妇女解放团体和同性恋解放团体都在争取参与更广泛的政治联盟。一些自称支持平等的活动者却仍把女性当作助手，还会用侮辱同性恋者的词攻击政敌。即将召开的制宪大会该让谁发言，成了摆在组织者面前的问题。<br><br>黑豹党领袖休伊·牛顿在一封给党员的公开信里承认了自己的不安。他写到，有些男人一听见同性恋这个词，就觉得自己的男子气概受到了威胁。他也曾有过这样的反应。把这种个人经验摊开来谈，在一个经常以持枪男子形象出现在报纸上的组织里，尤其引人注意。<br><br>这封信写于8月15日。牛顿在信中要求党员正视自己的偏见，停止这些辱骂，并让两个运动的代表充分参与革命会议。信件被其他团体转载，读者也追问，党内的日常分工和待人方式是否会随之改变。<br><br>当月，旧金山湾区的地下报纸《伯克利倒钩报》转载了这封信。原来不读黑豹党党报的人也能逐句讨论牛顿的提议。接下来在费城召开的大会上，妇女和同性恋解放团体带去自己的提案，要求有权决定会议究竟讨论哪些问题。 | M54 | 延后移置 | 公开信主题被移入1971—1972年的第二共同体。 | S47 |
| H58 | 革命人民制宪大会 | 1970 | 宾夕法尼亚州 · 费城 | 1970年9月，黑豹党邀请美国各地的团体到费城，请那些长期被排除在决策之外的人一起设想，假如由自己起草一部新宪法，最想把哪些权利写进去？到场者包括黑人运动组织者、妇女解放团体、同性恋解放团体和学生。<br><br>会议借用了美国制宪史上一个意味深长的地点。近两个世纪前，起草联邦宪法的代表也在费城开会。当时仍被奴役的黑人、妇女和许多没有财产的人，几乎无法决定谁能代表自己。大会发言者从这段历史追问，今天由谁来规定公民可以享有的权利。<br><br>参加者分组起草提案，从谁来管理街区警察，谈到孩子应接受怎样的教育、家庭能否得到住房和医疗保障。各方在代表名额和议题轻重上仍有分歧。费城会议留下了多份草案，原定接续的制宪工作最终没能形成一部共同认可的宪法。<br><br>大会讨论的“社区管理”在不同会场里有不同含义。谈警务的人关心居民能不能决定谁来街上执法、出了事怎样罢免负责人。谈教育的人则关心学校教什么历史，家长和学生有没有投票权。把这些意见放到同一份草案里，还要处理地方决定和普遍权利之间的冲突。 | M54、M63、B07、B14、B16、B17、B20 | 历史背景 | 代表资格与制度讨论为终章提供参照。现实中的大会没有接管费城市政厅，也没有建立游戏中的临时政府。 | S82、S83 |
| H59 | 牛顿谈革命共同体主义 | 1970 | 马萨诸塞州 · 波士顿学院 | 1970年11月，休伊·牛顿在波士顿学院面对约1200名听众提出，企业能把资本和生产移往世界各地，新技术又会让一部分工人长期失去就业机会。一个街区里的家庭能否找到工作，可能取决于远在海外的决策。<br><br>在这次演讲以前，黑豹党常用“国际主义”解释自己为什么支持越南等地的反战和解放运动。这个词的出发点是各国人民可以彼此支援。牛顿现在进一步追问，如果一个国家连境内的工厂明天开不开工都决定不了，它还能在多大程度上支配自己的事务？<br><br>牛顿把这种跨越国界、权力却高度集中的关系称为“共同体主义”。在他看来，长期失业的人同样有能力组织起来。各地居民若能联合掌握生产和生活资源，就可能改变这种关系。他把这一政治设想称为“革命共同体主义”。<br><br>当天的听众也能从街区里的早餐点理解这套说法。一间教堂厨房能决定先让哪些孩子吃上饭，却没法单独决定粮食价格、家长工资或房租。牛顿设想把许多这样的社区联系起来，让原本只能接受救济的人也能参与决定食物怎样生产、怎样分配。 | M19、M48、M51、M53、B07、B08、B09、B10 | 历史背景 | 游戏把政治理论转化为共同基金、社区交换和财政退出机制。各条路线的治理结果均为推演。 | S84 |
| H60 | 从青少年学院到奥克兰社区学校 | 1971—1982 | 加利福尼亚州 · 奥克兰 | 黑豹党成员经常出差、被捕或出庭，孩子的照料和上学很容易中断。1971年，党在奥克兰开办青少年学院，先接收成员的孩子。后来，附近家庭也希望送孩子来读书，学校逐步向社区开放，改称奥克兰社区学校。<br><br>后来担任校长的埃丽卡·哈金斯回忆，学校扩大招生时，一开始有九十名学龄儿童，几个月内就达到一百五十人的接收上限。等候名单越来越长，有些家庭甚至在孩子出生前就来排队。年龄更小的孩子可以先到幼儿照护中心，等长大后再进入课堂。<br><br>哈金斯和教师们按学习进度给孩子分组，一个孩子可以跟不同组的同学分别学阅读和数学。学校供应餐食，学生也参加讨论，处理同伴间的纠纷。到1982年停办时，学校已经在这座城市办了十余年。<br><br>接送也是学校工作的一部分。学生中有人来自邻近的公共住宅区，也有人住在海湾另一边。哈金斯记得，一位住在旧金山的老师每天早晨要去两户人家接孩子，放学再把他们送回去，这样坚持了好几年。她说起学校为什么像个大家庭时，举的就是这个例子。 | M17、M33、M43、M47、M53、B10、E08 | 历史背景 | Franklin留下的学校及其经费争议是虚构故事。真实学校提供的是教育实践和长期运营的参照。 | S60、S85、S61 |
| H34 | 牛顿与克利弗公开决裂 | 1971 | 奥克兰与阿尔及尔 | 1970年休伊·牛顿出狱时，黑豹党已有两处相隔万里的领导中心。牛顿在奥克兰推动早餐、诊所等社区工作，流亡阿尔及尔的埃尔德里奇·克利弗则主张把更多力量投入武装斗争。纽约分部成员的审判又加剧了双方的矛盾。<br><br>争执在普通成员中也有具体的缘由。纽约二十一人案里，一些人因凑不齐高额保释金而长期羁押。当地成员对总部如何分配捐款、谁有权处分一个分部越来越不满。有人写公开信批评领导层，消息随着地下报刊传到了西海岸和海外。<br><br>1971年2月，两人在电视节目中通过电话公开争执。克利弗要求恢复被开除成员的党籍，双方随后互相宣布开除对方。各地分部不得不选择听从哪一方，原来共用党报和联络渠道的成员也分成了彼此敌对的阵营。<br><br>同一场分裂在奥克兰和阿尔及尔留下了不同后果。奥克兰总部继续掌握原来的党报，把人手集中到社区服务和后来的市政竞选。克利弗一方失去了以全党名义对外联络的地位。对仍在狱中等待开庭的成员而言，连谁来为自己筹集保释金都成了问题。 | M49 | 重排顺序 | 游戏固定为访华归来后驱逐Ed；不据此改写真实先后顺序。 | S48、S49 |
| H36 | COINTELPRO曝光 | 1971 | 宾夕法尼亚州 · 米迪亚 | 1971年3月8日晚，一群自称“调查联邦调查局公民委员会”的人趁大批观众收看阿里与弗雷泽的拳击比赛，进入宾夕法尼亚州米迪亚镇的联邦调查局办公室。他们带走成批文件，筛选后把副本寄给记者和国会议员。<br><br>寄到《华盛顿邮报》记者贝蒂·梅茨格手里的信封里，有一份材料要求探员设法让反战人士感到身后有人监视。司法部得知报社拿到文件后要求暂缓刊登。编辑部面对的难题是，曝光行动会不会危及个人，又有哪些事情公众必须知道。<br><br>文件显示，探员长期收集反战学生和民权活动者的资料，甚至试图让他们觉得身边处处有人告密。一份文件里出现了鲜为人知的代号COINTELPRO。记者沿着这个线索申请公开更多文件，逐步揭开了秘密干预政治团体的计划。<br><br>参与取走文件的人中，有大学教师，也有一对家里还有年幼孩子的夫妇。他们约好事后分开生活，很长时间没有公开身份。四十多年后，其中几人才在采访和纪录片里讲出，自己如何选中一间地方办公室，又如何商定哪些文件应该交给报社。 | M56、M58 | 延长叙事 | 曝光过程在游戏延续到1972年，与医学调查交汇。 | S52、S03 |
| H37 | 越战老兵与“杜威峡谷三号”行动 | 1971 | 华盛顿特区 · 国会山 | 1971年4月19日，一批参加过越南战争的老兵来到华盛顿。他们借用美军在东南亚的行动代号，把这次反战抗议称为“杜威峡谷三号”。几天里，他们拜访议员，在街头重演越南村民遭到搜查时的情景。<br><br>第一天，老兵陪同阵亡军人的母亲走向阿灵顿国家公墓，想为死去的亲人和战友献花。代表们未获准进入，只得把花圈放在门口。接着，他们越过波托马克河，沿着通往国会的道路行进，晚上就睡在国家广场上。<br><br>4月22日，退伍海军军官约翰·克里在参议院作证，讲述老兵对战争的质疑和回国后的困境。第二天，老兵们在国会大厦前排起长队，有人报出姓名和所属部队，把服役所得的勋章、绶带掷过围栏。<br><br>克里作证时，请议员设想自己要怎样去要求一个人，成为为一场错误的战争而死的最后一名士兵。由亲自受过训练、执行过命令的人提出这个问题，令当时常把反战者和前线军人分成两边的争论多了一种声音。有人珍藏多年的奖章，也在这场争论中成了抗议的信物。 | M62 | 跨年代融合 | 与1932年Bonus Army结合；Leon不是历史运动的真实领导者。 | S53、S54、S104 |
| H61 | 伯克利人民免费诊所开门 | 1971 | 加利福尼亚州 · 伯克利 | 1970年代初，旧金山湾区已有一些靠志愿者维持的免费医疗点。黑豹党成员在办早餐、送食品时，还会遇到另一批很少走进诊室的人。有的家长工作时间和门诊时间重合，有的病人担心挂号以后还要付多少检查费，往往拖到实在难受才去急诊。<br><br>1971年春，伯克利居民看到一张开诊海报，邀请他们在4月24日星期六下午两点，到阿德莱恩街3236号参加开幕活动。黑豹党以联合创始人鲍比·西尔的名字为诊所命名，并在海报上告诉街坊，开门当天还会免费发放食物和衣物。<br><br>这是黑豹党在旧金山湾区开办的第一家免费诊所。当地分部希望那些付不起诊费、又难以到大医院看病的人能在住处附近求医。海报留下了分部的地址和电话，居民可以直接联系组织诊所的人，询问开诊和服务安排。<br><br>海报上写了两个容易混淆的地址。阿德莱恩街是诊所，想提前帮忙或打听细节的人，则可以去第十街的黑豹党伯克利分部。把这两处地点并排印出来，居民就能看出，一边需要医护人员值班，另一边还要有人接电话、募集衣物、把消息送到街坊手里。 | M18、M53、B03、B13、B15 | 历史背景 | 海报记录一个具体诊所的开张。游戏把类似项目提前，Vivian的值班安排和市政交接均为创作。 | S86 |
| H35 | 休伊·牛顿访华 | 1971 | 中国 · 北京等地 | 1971年夏，尼克松宣布将访问中国。几个月前刚经历分裂的黑豹党也在争取国际支持，希望中国公众能直接听到美国黑人运动的声音。9月底，休伊·牛顿、伊莱恩·布朗和罗伯特·贝一行三人抵达中国。<br><br>筹备行程的布朗此前曾跟随另一支美国代表团去过中国。她后来回忆，牛顿突然要求安排访问，办理旅行手续、联系使馆和旅行社的工作都落到了她身上。贝则在出发前不久才加入，随行负责牛顿的安全。<br><br>三人带来一份请愿书，希望中方在同尼克松会谈时替受压迫的人争取权利。十天的访问中，他们见到了周恩来。回国后，牛顿等人举行记者会，《黑豹》党报也在10月刊出访问经过，让此前很少受到美国媒体关注的请愿书有了读者。<br><br>牛顿原希望亲自把请愿书交给毛泽东。实际上，周恩来在国庆宴会上接待的还有一批政治立场各异的美国来宾。对中方来说，接触这些团体和筹备美国总统来访可以同时进行。次年二月，尼克松照计划抵达北京。 | M48 | 历史改编 | 代表团见闻与Simone随行均为游戏创作。 | S50、S51 |
| H38 | 塔斯基吉实验公开曝光 | 1972 | 华盛顿特区与阿拉巴马州 | 美国公共卫生署雇员彼得·巴克斯顿在工作中得知，阿拉巴马州一批黑人男性被跟踪观察了几十年，明明已有青霉素可用，研究方却一直没有给他们适当治疗。他两度向上级提出异议，项目仍在继续。<br><br>巴克斯顿质疑的是一项已经得到多次内部审查的决定。负责研究的人希望继续观察幸存者，一直等到他们去世，再通过尸检查明疾病留下的损伤。对参加者而言，这意味着医生还要继续记录他们的病情，哪怕此时接受治疗仍有可能避免部分严重的并发症。<br><br>1972年7月25日，美联社记者珍·赫勒披露了这项研究。报道指出，许多参加者误以为自己一直在接受治疗。独立顾问小组审查后建议立即终止研究。当年秋天，项目结束，幸存者后来获得医疗照护和赔偿。<br><br>报道让追究责任有了具体的对象。参加者和家属在次年提起集体诉讼，1974年与联邦政府达成一千万美元的庭外和解。直到又过了二十多年，几名年迈的幸存者才在白宫亲耳听到总统道歉。另一些人已经去世，由亲属代他们出席。 | M55 | 历史改编 | Vivian、Whitman、Harlow是游戏叙事角色；不替代受害者与真实举报、报道过程。 | S01、S09、S98 |
| H39 | 黑豹党参与奥克兰选举 | 1973 | 加利福尼亚州 · 奥克兰 | 1972年夏，黑豹党在奥克兰举办大型社区活动。党报提前印出通知，列明领取整袋食品的地方，也邀请居民接受健康检查。对第一次来参加活动的人，摆在眼前的是家里这一星期需要的食物，身边又有可以当面询问选民登记手续的组织者。<br><br>经营早餐点、诊所和学校时，黑豹党成员常要为场地和经费问题与市政府打交道。1973年，他们把多年积累的街区联系用在奥克兰市政选举上。鲍比·西尔竞选市长，伊莱恩·布朗竞选市议员，志愿者挨家挨户帮助居民登记投票。<br><br>奥克兰实行全市范围的投票。一个候选人即使在自己最熟悉的黑人街区赢得多数，也得争取其他社区的选票。过去的售报员和早餐点志愿者开始核对选民名册，提醒选民何时投票，还要在首轮投票后回到居民门前，解释如果没有人得票过半，为什么还要举行决选。<br><br>在九名市长候选人中，西尔首轮得票第二，取得与现任市长约翰·雷丁一对一决选的资格。最终雷丁连任，布朗也未能进入市议会。四年后，布朗把这次竞选积累的经验用在另一场选战中，帮助奥克兰选出了首位黑人市长。 | M51、B11、B12、B13、B14、B15 | 提前移置 | 选举路线被提前，并扩写为虚构市政治理路线R4。 | S55、S56、S57、S105 |
| H40 | 鲍比·西尔离开黑豹党 | 1974 | 加利福尼亚州 · 奥克兰 | 从1966年和牛顿一起写下《十大纲领》起，鲍比·西尔一直是黑豹党最为人熟悉的面孔之一。他以主席身份到各地演讲，经历了芝加哥和纽黑文两场审判，获释后又带队挨家挨户为奥克兰市长选举拉票。<br><br>同样是站在台上讲话，市长竞选期间的西尔面对的是一连串地方事务。警察应该向谁负责，租不起房子的人该去哪里，市政府能不能为年轻人提供岗位？过去可以拿去向政府请愿的要求，现在选民要他说明，换他上台准备怎样办。<br><br>1973年竞选失利，次年西尔离开黑豹党。这时牛顿也离开美国去了古巴，两位创始人都退出了奥克兰的日常领导工作。西尔后来到费城天普大学教授非裔美国人研究，把创党和组织社区的经历带进课堂。<br><br>对这次离开的具体经过，昔日同伴留下了不同的叙述。西尔此后继续以个人名义写作、公开演讲，谈自己和牛顿最初怎样招募成员、制定纲领。2002年，他回到奥克兰，与年轻活动者交流。那些后来才出生的听众还有机会向创始人本人追问当年的决定。 | M52、E01 | 虚构归宿 | 好莱坞编剧是Robert固定结局，不是Bobby Seale的真实职业结局。 | S58、S55 |
| H62 | 伊莱恩·布朗执掌黑豹党 | 1974—1977 | 加利福尼亚州 · 奥克兰 | 伊莱恩·布朗在费城北部由母亲独自抚养长大，年轻时学过钢琴，后来到洛杉矶追求音乐事业。她给当地黑人报纸写稿，也开始参加政治活动。1968年金牧师遇刺后，她第一次走进黑豹党的会议。此后她还把运动中的经历谱成歌曲，录制唱片。<br><br>伊莱恩·布朗在洛杉矶加入黑豹党后，参与筹办儿童早餐、免费法律援助和接送家属探监的巴士，后来负责党报和宣传工作。1974年，休伊·牛顿为躲避刑事追诉前往古巴，把组织的领导权交给了布朗。<br><br>她接手时，几年前遍布各州的分部已大幅收缩，奥克兰成了活动中心。布朗亲自参加过市议会竞选，知道从一家一户敲门到选票装进票箱要经过哪些环节。她把组织者安排到选举工作中，同时还要为学校争取经费，让教师和厨房职员能照常领到薪水。<br><br>在她任内，奥克兰社区学校继续接收党外家庭的孩子，竞选团队也开始为党外候选人拉票。1977年，她帮助莱昂内尔·威尔逊赢得选举，奥克兰有了第一位黑人市长。同年她结束了领导工作。她在回忆录里写道，即使坐到主席的位置，女性下达的命令仍常受到男性同僚的挑战。 | M05、M35、M41、M42、M54、M61 | 提前移置 | Evelyn Brooks的劳动经历、进入三人领导层和主持听证均为虚构。她与布朗的任期、职务不能直接画等号。 | S87、S57、S88 |
| H65 | 《国家研究法》与《贝尔蒙报告》 | 1974—1979 | 美国 · 国会与生物医学伦理委员会 | 塔斯基吉研究曝光后，公众开始追问，参与研究的人怎样才能知道自己承担的风险？谁有权叫停危险的项目？1974年7月12日，《国家研究法》生效，设立专门委员会，为涉及人体的生物医学和行为研究拟订伦理准则。<br><br>临床上，医生通常根据眼前这位病人的需要选择治疗。研究却可能要把许多人分成几组，比较不同做法，答案出来时，眼前这位病人未必能从中受益。两件事经常在同一所医院、由同一名医生进行，参加者很容易把研究中的检查当成专为自己安排的治疗。<br><br>1979年公布的《贝尔蒙报告》把三项原则落到具体选择上。尊重个人，意味着让人听懂研究内容并能自由拒绝。行善，要求权衡预期收益与可能伤害。公正，则要求研究者说明为何选择这群人承担风险，研究成果又由谁享有。<br><br>报告举了囚犯的例子。监狱里的人也有权决定是否参加研究，可是当招募者掌握着他们的生活条件时，一句“我愿意”很难说明全部情况。审查者还要问，拒绝会不会招来不利待遇，参加所能换来的好处是否大到让人几乎无法说不。 | M24、M25、M55、E08 | 历史背景 | 制度改革晚于Vivian的调查。游戏中的病人可以质疑研究，但当年尚无这份报告可供援引。 | S90 |
| H63 | 丘奇委员会调查情报机构 | 1975—1976 | 华盛顿特区 · 参议院 | 1970年代初，联邦调查局秘密监视反战人士的文件外泄，随后又有报道揭露中央情报局在美国国内搜集公民资料。1975年1月，参议院成立特别委员会，由爱达荷州参议员弗兰克·丘奇主持，调查情报机关究竟做过什么。<br><br>调查人员发现，美国国家安全局曾经从电报公司取得进出美国的大量国际电报，又按有关部门提供的名单查找特定姓名。对一名在美国国内参加反战活动的人来说，哪怕只给海外朋友发过一封电报，内容也可能已经被情报人员读过。<br><br>委员会调阅内部文件，传唤官员作证，把秘密拆阅邮件、监听和挑拨政治团体内斗的做法带到公开听证会上。1976年，委员会发表调查报告。参议院同年设立常设情报委员会，使国会能持续审查情报机构的预算和行动。<br><br>调查还留下一个制度难题。情报机关往往以保密为由拒绝向外人解释，普通公民又很难知道自己曾受监听，因而几乎无从提出异议。1978年，国会通过《外国情报监视法》，为特定的情报监听设置了由专门法院审查政府申请的程序。 | M56、M58、B01 | 历史背景 | 先有文件曝光，后有国会调查。游戏把数年的追查压进1972年前后，Black Winter与医学线的交叉属于虚构。 | S12 |
| H64 | 退伍军人社区咨询中心设立 | 1979 | 美国 · 退伍军人事务系统 | 越战结束数年后，一些退伍军人仍会因一阵突如其来的响声惊醒，难以维持工作，也不知怎样向家人谈起战友的死亡。有人不愿回到大型医疗机构求助，身边又很难找到能听懂这些经历的人。<br><br>战友之间原本有一套彼此熟悉的说话方式，回家以后，这层联系往往突然中断。家人盼着重逢，却可能不知道对方为什么避开人群、为什么不肯提起某一天的经历。老兵面对的困难很快就牵涉配偶、孩子和一起工作的同事。<br><br>1979年，美国国会设立退伍军人社区咨询中心。工作人员主动走访老兵，提供个人、团体和家庭咨询，也帮助他们联系其他福利与医疗服务。许多接待人员自己就当过兵，来访者可以先和同袍谈一谈返乡后的生活。<br><br>后来，服务对象随着不同年代军人的需要而扩大。海湾战争后，国会把越战以后其他武装冲突的参加者也纳入进来。1996年，第二次世界大战和朝鲜战争的参战者也取得资格。离开战场已经几十年的人，仍可以走进社区里的中心谈起旧事。 | M29、M62、E07 | 历史背景 | Leon在修理厂发起的老兵互助早于1979年。这里对照的是后来出现的公共服务，游戏中的修理厂不属于联邦机构。 | S89 |
| H41 | 黑豹党的衰落与社区学校关闭 | 1982 | 加利福尼亚州 · 奥克兰 | 进入1970年代，黑豹党经历了领导层分裂、刑事诉讼和联邦调查局的秘密干预。总部又把各地人手调往奥克兰参加选举。许多分部失去骨干，原来分布在多个城市的活动，逐渐集中到少数仍在运行的社区项目。<br><br>组织萎缩在一个街区里有很具体的迹象。原来每周都能见到的售报员离开了，给孩子做早餐的厨房少了固定轮班的人，办公室的房租却照样要交。全国领导层可以宣布改变路线，每一处服务点能不能继续开门，还得看本地有没有人接手。<br><br>奥克兰社区学校维持了更长时间。即使黑豹党已很少出现在全国新闻里，孩子们仍每天来上课、吃饭。1982年学校停办，黑豹党最后一批长期运作的机构也随之消失。后来人们常用这一年标记组织历史的终点。<br><br>学校关闭以后，留下的校刊、课程表、课堂照片和师生口述成了另一类历史资料。报纸上常见的黑贝雷帽和街头巡逻，只能解释这段经历的一部分。跟随校车上过学的孩子记得的还有在校吃的三顿饭、负责接送的人，以及开会时自己也能举手发言的教室。 | M64、B21 | 压缩年代 | M64把统一组织的终结提前到1972年。B21中由居民接手的厨房，借鉴了社区服务有可能比中央组织延续更久的经历。 | S59、S60、S61 |
| H42 | 费城MOVE轰炸 | 1985 | 费城 · 奥塞奇大道 | 费城的MOVE团体成员在奥塞奇大道一座联排住宅里集体生活。围绕扩音器、垃圾和屋顶工事，邻里纠纷持续升级。1985年5月13日，警方为执行逮捕令封锁街道，与屋内人员交火。<br><br>警方当天疏散了周围住户，向屋顶工事喷射高压水柱，试图打开缺口。屋顶的障碍一直没能清除，指挥人员转而决定从直升机向屋顶投下炸弹，希望炸开一个可以投放催泪瓦斯的洞。现场人员此前已经注意到，屋顶可能还放着一桶汽油。<br><br>屋顶起火后，现场指挥人员决定暂缓灭火，火势沿相连的屋顶蔓延。屋内11人死亡，其中5人是儿童，街区共有61所住宅被毁。市调查委员会随后举行听证，追查谁批准投放炸弹，以及为何没有及时把火扑灭。<br><br>整座房屋里，只有拉莫娜·阿非利卡和一个叫伯迪的男孩生还。他们从地下室的窗户逃了出来。当天早晨按警方要求离家的邻居，傍晚也失去了家园。约二百五十人无家可归，安置、重建和新屋质量的纠纷又困扰了这个街区多年。 | M34 | 跨年代融合 | 真实事件为费城警方在市领导批准下投下炸药；不可写成真实联邦空军轰炸。 | S06、S97 |
| H43 | 休伊·牛顿遇害 | 1989 | 加利福尼亚州 · 西奥克兰 | 1989年8月22日凌晨，47岁的休伊·牛顿在西奥克兰街头遭枪击身亡。这里离他和鲍比·西尔当年组织街头巡逻的地方很近。消息传出时，黑豹党最后一所社区学校已经关闭七年，昔日的全国性组织也已解体。<br><br>警方后来逮捕了泰隆·罗宾逊。罗宾逊是当地另一个组织“黑人游击队家族”的成员，曾参与毒品交易，后来因杀害牛顿被判有罪。早年跟随牛顿、在街区里分发食物的同伴，如今要在同一片街区为这名创党人举行悼念。<br><br>在公众记忆里，牛顿常坐在一把高背藤椅上，手握长矛和枪。晚年的他还留下了另一份有关黑豹党的记录。他在加州大学圣克鲁兹分校取得博士学位，论文专门研究联邦调查局如何干预和瓦解这个组织。<br><br>这份论文的题目是《对黑豹党的战争》。牛顿以当事人和研究者的双重身份，利用公开的政府档案梳理警察突袭、卧底活动和政治宣传。后来者既能读到他给出的解释，也能拿着同一批公文，同其他党员、律师和社区居民的回忆逐项比对。 | M59 | 提前移置 | Trey遇害被提前到1972年。游戏没有认定Hale是幕后主使，也没有照搬现实中的凶手身份。 | S62、S59 |

### 医学线的事实边界\r
\r
塔斯基吉研究始于1932年，1972年曝光后结束。研究没有收集有效知情同意，未向受试者提供适当治疗；本作不可把它写成“研究人员主动感染黑人受试者”。Caldwell融合多名执行、管理与辩护者的特征，不能等同单个真实医生。Black Winter参与后期掩盖是架空创作，不能据此声称COINTELPRO组织了真实研究。[CDC时间线](https://www.cdc.gov/tuskegee/about/timeline.html)\r
\r
### 军事线的事实边界\r
\r
M34借鉴1921年塔尔萨与1985年MOVE事件的不同意象。1985年MOVE事件涉及费城警方投掷炸药及市级决策，不是1969年的联邦军事轰炸。M45借鉴1970年肯特大学事件，Hargrove的种族观念与一人贯穿所有危机的安排是虚构。[MOVE调查报告](https://www.phila.gov/media/20220609141446/move-investigation-report-20220609.pdf)、[肯特大学档案](https://www.library.kent.edu/special-collections-and-archives/kent-state-shootings-may-4-collection)\r
\r
\r
<a id="relations"></a>\r
\r
## 10. 人物关系与权力结构\r
\r
政府与社会势力不是一条共同指挥链。FBI局长、地方办事处、特别探员与线人可形成情报管理关系；总统、州长、州国民警卫队、联邦军队、地方司法、医学机构和资本之间，应分别描述法定权限、合作、冲突或利益交集。医学研究也早于Black Winter，不由Hale从头组织。\r
\r
| 人物一 | 人物二 | 关系 | 说明 |\r
|---|---|---|---|\r
| Simone Carter | Vivian Carter | 姐妹 | 家庭与公共卫生线交汇；Vivian保有调查自主权。 |\r
| Simone Carter | Leon Brooks | 童年好友 | 战争经历最终连接老兵运动与社区联盟。 |\r
| Simone Carter | William O'Connor | 信任与背叛 | 从街头伙伴到安全主管，M56揭露线人身份。 |\r
| Trey Maxwell | Robert Shaw | 联合创始人与路线分歧 | 两次权力接替，Two Lines失败不抹去共同责任。 |\r
| Trey Maxwell | Franklin Humphrey | 共同体与群众基础 | 黄金时代合作；Franklin掌握社区财政与联盟。 |\r
| Trey Maxwell | Ed Crawford | 合作至驱逐 | 犯罪经济与共同体路线分歧，在M49公开决裂。 |\r
| Robert Shaw | Franklin Humphrey | 行政权与群众权威 | Trey入狱后三方竞争的重要一轴。 |\r
| Robert Shaw | Ed Crawford | 行政权与行动力量 | 警察局事件后Robert追问授权。Ed出逃后，原有党内席位与地下资源分别转交。 |\r
| Simone Carter | Evelyn Brooks | 从互助住所到两本账 | 相识于女工讨薪，在Velvet争取住户自治。灾后她们共同签下救济支出，又要为钱的来路接受问责。 |\r
| Simone Carter | Ed Crawford | 共同涉案与地下交接 | 两人一起参与警察局袭击。Ed出逃古巴，Simone留城，灾后接手他的犯罪和地下势力。 |\r
| Evelyn Brooks | Robert Shaw | 居民代表与中央党务 | 早在纲领会议上两人就为居民席位交涉，灾后共同主持重建。 |\r
| Evelyn Brooks | Franklin Humphrey | 救援与社区代表 | Franklin协调重建经费，Evelyn让安置点选出的代表参与分配。 |\r
| Evelyn Brooks | Ed Crawford | 党内席位更替 | Ed流亡后，Evelyn凭借权益工作和救援网络进入灾后领导三角。 |\r
| Simone Carter | Robert Shaw | 行动与最后的领导 | 终章主持革命，M64结束组织，E01送别。 |\r
| Simone Carter | Franklin Humphrey | 共同建设Blackwood | 早餐、医疗、合作经济与彩虹联盟的执行伙伴。 |\r
| Simone Carter | Audrey Dawson | 独立政治盟友 | 妇女解放、性少数平等、司法权利与制度约束。 |\r
| William O'Connor | Franklin Humphrey | 渗透与遇害关联 | M38的背叛在M56才被确认，具体执行细节待写。 |\r
| Raymond Mitchell | William O'Connor | 线人与直接联系人 | FBI线人管理关系；不等同PLP内部命令链。 |\r
| Richard Hale | Raymond Mitchell | 办事处与特别探员 | Black Winter地方执行与联络。 |\r
| J. Edward Harrod | Richard Hale | 联邦上级与地方执行 | 联邦支持不使州政府与军队成为FBI下属。 |\r
| Richard Hale | Dr. John Caldwell | 后期掩盖中的利益合作 | 公共卫生调查引发政治丑闻后建立交集。 |\r
| Vivian Carter | Dr. John Caldwell | 医学伦理对抗 | 从学术尊重到证据揭露、受害者证词与听证。 |\r
| Vivian Carter | Peter Whitman | 研究者与举报人 | 共同恢复证据，保护受害者的主体性。 |\r
| Vivian Carter | Jane Harlow | 研究与独立报道 | 共同公开医学项目，不能由Simone代替决定。 |\r
| Edward Harrington | Robert Shaw | 司法追诉 | 真实党内犯罪与政治司法交织。 |\r
| George Whitmore | Jonathan F. Kessler | 州权与联邦平权冲突 | M01大学入学事件，不是共同阴谋关系。 |\r
| Jame R. Rhode | Maj. Gen. Charles R. Hargrove | 州政府与州武装 | 州级指挥体系；联邦化后的法律关系需另写。 |\r
| Gen. Douglas Mercer | Maj. Gen. Charles R. Hargrove | 军事干预协同 | R5中联邦与州行动协同，并非默认同一指挥链。 |\r
| Simone Carter | Anthony Bellandi Sr. | 经Clarence引介的政商往来 | M04先接触Clarence，M22后才与Bellandi Sr.建立直接关系；合作不构成家族归属。 |\r
| Simone Carter | Anthony Bellandi Jr. | 有限市政合作 | 社区建设与地方机器存在合作与冲突。 |\r
| Simone Carter | Elizabeth Bellandi | 长期政治联系 | 可能影响政治和解及E06，但非固定必然结果。 |\r
| Audrey Dawson | Trey Maxwell | 长期思想伙伴与密切政治合作 | Audrey与Trey长期直接讨论社会主义共同体、群众自治及妇女与性少数解放，彼此信任并能够公开提出分歧。M54延续这段交流；Audrey保有独立身份。 |\r
| Audrey Dawson | Robert Shaw | 长期信任、司法协作与路线讨论 | Audrey与Robert在司法责任、事实核查与组织制度上长期密切合作。M41中的支持与争论、M46的声援联络和M61的最后协商构成持续关系，不依赖Simone居中介绍。 |\r
| Audrey Dawson | Vivian Carter | 大学师友与学术、社会运动联系 | 两人在大学公开讨论与读书会中建立长期联系，围绕医疗志愿、研究伦理和校园声援保持来往。Audrey提供师生网络与讨论支持，Vivian主导自己的医学调查。 |\r
\r
Simone与Bellandi家族的个人权力线，与PLP的组织权力线可能发生分离。家族可以阻碍合作经济，也可能支持社区建设、反对轰炸或促成和解。其秘密交易与腐败均是虚构，不构成对真实原型的事实指控。\r
\r
\r
<a id="closures"></a>\r
\r
## 11. 主要反派收束与人物任务归属\r
\r
| 反派 | 主要对抗形式 | 最终命运方向 |\r
|---|---|---|\r
| George Whitmore | 政治斗争、教育平权 | 政治失败或继续活跃于政坛 |\r
| Jame R. Rhode | 州政府与地方运动的冲突 | 继续执政或受到政治追责 |\r
| Charles Hargrove | 军事管制与国家暴力 | 军事调查、卸任或终章冲突 |\r
| John Caldwell | 医学调查、伦理审查 | 实验曝光、公开听证及司法责任 |\r
| Edward Harrington | 法庭与政治司法 | 职务受损、司法调查或继续执政 |\r
| Raymond Mitchell | 联邦调查与线人案件 | 随O'Connor身份曝光受到调查 |\r
| William O'Connor | 私人关系与背叛 | 作证、受审、逃离或彻底决裂 |\r
| J. Edward Harrod | 联邦反情报体系 | 政治丑闻、卸任或体系重组 |\r
| Richard Hale | 主要阴谋与最终对抗 | 晋升、调查、失职或虚构冲突中死亡，命运可变 |\r
| Douglas Mercer | 联邦军事干预 | 仅在最高烈度终章直接登场 |\r
| Thomas K. Brennan | 警务监督与机构责任 | 解除职务调查、辞职后支持强硬路线，或按路线留任 |\r
| Patrick Donnelly | 地方腐败、投诉与证词 | 撤职调查、退休止损，或问责失败后保有影响 |\r
| Calvin D. Kincaid | 县域选举、羁押待遇与滥权调查 | 连任、败选或受到追责；市长不直接决定其职位 |\r
| Russell V. Vance | 州级警务记录与公开调查 | 听证、停职调查、政治牺牲或机构调整后留任 |\r
\r
各反派不必通过最终Boss战死亡。Trey与Franklin之死应拥有不同意义，不能都归结为Hale个人策划。\r
\r
### 原版人物任务范围\r
\r
范围是人物线覆盖区间，不表示逐任务直接出场。\r
\r
| 人物 | 主要任务 | 人物高潮 |\r
|---|---|---|\r
| Simone Carter | 全部主线 | 最后革命与个人结局 |\r
| Trey Maxwell | M09—M20、M47—M59 | Death of a Panther |\r
| Robert Shaw | M09—M64、E01 | Two Lines、The Last Chairman |\r
| Franklin Humphrey | M12—M38 | Blackwood、Rainbow、Judas |\r
| Ed Crawford | M12—M32、M49、M60 | 警察局事件、出逃古巴、海外决裂 |\r
| Evelyn Brooks | M04—M61 | 女工与性少数权益、灾后领导、两本账 |\r
| William O'Connor | M03—M57 | Judas、The Informant |\r
| Audrey Dawson | M18—M58 | Free Audrey |\r
| Vivian Carter | M01—M58 | The Human Files |\r
| Leon Brooks | M07—M62 | The Second Bonus March |\r
| Marcus K | M09 | The Last Speech |\r
| Michael Kingwood | M26—M27 | The City Burns |\r
| George Whitmore | M01、M31 | The Schoolhouse Door |\r
| Jame R. Rhode | M15—M63 | 州级政治危机 |\r
| Charles Hargrove | M01、M34、M45、M63 | Blackwood、校园枪击、军事干预 |\r
| John Caldwell | M18、M24、M25、M55 | The Human Files |\r
| Edward Harrington | M20、M38—M41、M50 | The Trial |\r
| Richard Hale | M06—M64 | Black Winter、最终镇压 |\r
| Raymond Mitchell | M06—M57 | The Informant |\r
| J. Edward Harrod | M20—M58 | Black Winter |\r
| Bellandi家族 | M04—E06 | The Machine、The Broker |\r
| Jonathan Kessler | M01—M02 | 大学废除种族隔离 |\r
| Lawrence Jefferson | M02—M31 | 民权改革与越战 |\r
| Richard Noland | M31—M64 | Presidential Address |\r
| Douglas Mercer | M63军事干预分支 | The Fallen Republic |\r
\r
### 七条汇合的人物线\r
\r
- Simone与五位领导人：组织的崛起与覆灭。\r
- Vivian与Caldwell：科学、医学伦理与公共权力。\r
- Franklin与O'Connor：群众理想、信任与背叛。\r
- Robert与Harrington：革命路线、司法与组织责任。\r
- Leon与Hargrove：战争、爱国主义与国家暴力。\r
- Simone与Bellandi家族：革命权力与个人权力的分离。\r
- Trey与Hale：社会主义共同体与联邦反情报体系的冲突。\r
\r
七条人物线在1972年最后革命中汇合，组织覆灭后各自留下社会遗产与个人后果。\r
\r
\r
### 2026-12-08新增警务人物任务归属\r
\r
| 人物 | 关联任务 | 人物高潮 |\r
|---|---|---|\r
| Nathaniel 'Nate' Ellis | M03、M14、M40、M43、M58 | 警徽、社区与自己签过的报告 |\r
| Capt. Patrick Donnelly | M03、M14、M27、M42、M43、M58 | 熟人、人情与选择性执法 |\r
| Sheriff Calvin D. Kincaid | M03、M41、M50、M58、M62 | 县域选票与拘留设施之外的等待 |\r
| Supt. Russell V. Vance | M15、M34、M45、M58、M62、B05、B14、B19 | 把政治判断写成执行程序 |\r
| Thomas K. Brennan | M10、M14、M34、M38、M44、M58、B12、B14 | 专业化、机构声誉与公共监督 |\r
\r
<a id="scale"></a>\r
\r
## 12. 任务规模与待定事项\r
\r
| 篇章 | 任务范围 | 数量 |\r
|---|---|---|\r
| 序章：The Schoolhouse Door | M01—M02 | 2 |\r
| 第一幕：The Streets | M03—M11 | 9 |\r
| 第二幕：The Golden Age | M12—M20 | 9 |\r
| 第三幕：The Empty Throne | M21—M34 | 14 |\r
| 第四幕：The Dark Age | M35—M46 | 12 |\r
| 第五幕：The Return | M47—M52 | 6 |\r
| 第六幕：The Second Commonwealth | M53—M58 | 6 |\r
| 第七幕：All Power | M59—M64 | 6 |\r
| 主线合计 | M01—M64 | 64 |\r
| 五条动态终章路线 | B01—B21 | 21 |\r
| 尾声候选 | E01—E08 | 8 |\r
\r
- 部分新增任务与军政医疗角色姓名为V5.0暂定方案。\r
- O'Connor的最终命运、Trey被杀的具体凶手、总统对Black Winter的知情程度、联邦军事干预的授权程序尚未确定。\r
- M41为前期追诉与履职危机；M50集中呈现驱逐Ed之后的再度被捕及获释。司法程序细节仍待写作，不另拆司法程序任务。\r
- Evelyn Brooks在统一组织解体后的个人去向未定。Ed在古巴期间仍能发表政治主张，党籍止于M49。\r
- 五路线触发阈值未设定。仅保留群众基础、经济自主、联盟凝聚、制度通路与干预烈度等叙事条件，不编造数值公式。\r
- 新增B01—B21仅为网页与文档使用的稳定索引；英文分支任务名称与原顺序保留，中文分支译名为本次整理补充。\r
- 人物任务区间是叙事覆盖范围，不能理解为每个角色都直接出现在该区间每个任务中。网页关联区分直接点名与整理补充的主题关联。\r
- 事件年代以历史档案为准，人物合成、日期移置和架空分支见各卷改编说明。\r
\r
\r
<a id="sources"></a>\r
\r
## 13. 本次史实核对来源\r
\r
- **S01** [CDC：塔斯基吉实验时间线](https://www.cdc.gov/tuskegee/about/timeline.html)　1932—1972、知情同意缺失与未给予治疗。
- **S02** [美国司法部档案：1963年肯尼迪致华莱士电报](https://www.justice.gov/d9/crt/legacy/2011/06/14/035-ua-birmingham-part1.pdf)　大学入学、法院命令与国民警卫队联邦化。
- **S03** [FBI：1954—1971历史与COINTELPRO](https://www.fbi.gov/history/history-of-the-fbi/and-justice-for-all)　反情报项目及1971年档案外泄；官方自述需结合其他档案研读。
- **S04** [肯特大学档案馆：May 4 Collection](https://www.library.kent.edu/special-collections-and-archives/kent-state-shootings-may-4-collection)　1970年5月4日，4人死亡、9人受伤。
- **S05** [美国国会图书馆：塔尔萨大屠杀](https://guides.loc.gov/chronicling-america-tulsa-race-riots?loclr=ealn)　1921年Greenwood社区毁灭，与游戏轰炸不同。
- **S06** [费城市政府：MOVE调查报告](https://www.phila.gov/media/20220609141446/move-investigation-report-20220609.pdf)　1985年费城警方投掷炸药及市级责任，不是联邦空军轰炸。
- **S07** [美国国家公园管理局：1932 Bonus Army](https://www.nps.gov/articles/the-1932-bonus-army.htm)　一战老兵补偿运动的历史背景。
- **S08** [黑豹党党报原件：Serving the People，1969](https://www.hcactraining.org/s/hcacdigitalarchive/item/7762)　1969年党报社区服务材料；提供早餐、医疗与衣物等项目的当时记录。
- **S09** [美国疾病控制与预防中心 · 塔斯基吉未治疗梅毒研究：时间、知情同意与感染事实](https://www.cdc.gov/tuskegee/about/index.html)
- **S10** [巴尔的摩大学：D'Alesandro档案](https://archivesspace.ubalt.edu/repositories/2/resources/34)
- **S11** [马里兰州档案馆：达历山德罗三世市长生涯](https://msa.maryland.gov/megafile/msa/speccol/sc3500/sc3520/012400/012491/html/dalesandro3.html)
- **S12** [美国参议院 · Church Committee：情报机构调查与监督改革](https://www.senate.gov/about/powers-procedures/investigations/church-committee.htm)
- **S13** [阿拉巴马大学：废除隔离历史](https://www.ua.edu/about/history/desegregation/)
- **S14** [美国国家档案馆 · 沃伦委员会报告第一章](https://www.archives.gov/research/jfk/warren-commission-report/chapter-1)
- **S15** [斯坦福大学King研究所：Malcolm X](https://kinginstitute.stanford.edu/malcolm-x)
- **S16** [美国国家档案馆 · 越南战争回顾展第五至八章](https://www.archives.gov/exhibits/remembering-vietnam-online-exhibit-episodes-5-8)
- **S17** [美国国务院 · 1965年3月16日越南政策备忘录](https://history.state.gov/historicaldocuments/frus1964-68v02/d200)
- **S18** [GLBT历史学会：重建康普顿咖啡馆骚乱的档案](https://www.glbthistory.org/newsletter-blog-2020/08-feature)
- **S19** [美国国家档案馆 · 黑豹党的成立与政治背景](https://www.archives.gov/research/african-americans/black-power/black-panthers)
- **S20** [National Center for Civil and Human Rights · 黑豹自卫党：巡逻与社区项目](https://learn.civilandhumanrights.org/classroom-resources/biographies/black-panther-party-for-self-defense/)
- **S21** [杰克逊州立大学馆藏 / HCAC数字档案 · 1966年《十大纲领》与1967年党报所载文本](https://hcactraining.org/s/hcacdigitalarchive/item/8030)
- **S22** [加州司法部 · 加州赔偿报告第11章：枪支立法与州议会抗议](https://oag.ca.gov/system/files/media/ch11-ca-reparations.pdf)
- **S23** [加州上诉法院 · 人民诉牛顿案判决书（Justia收录）](https://law.justia.com/cases/california/court-of-appeal/3d/8/359.html)
- **S24** [PBS · 释放休伊运动时间线](https://www.pbs.org/hueypnewton/actions/actions_freehuey.html)
- **S25** [斯坦福大学King研究所：孟菲斯环卫工人罢工](https://kinginstitute.stanford.edu/memphis-sanitation-workers-strike)
- **S26** [斯坦福大学金研究所 · 金牧师遇刺](https://kinginstitute.stanford.edu/assassination-martin-luther-king-jr)
- **S27** [美国司法部：历史司法部长传记](https://www.justice.gov/ag/bio/kennedy-robert-francis)
- **S28** [美国国家档案馆 · 司法部1968年6月5日至6日值班记录](https://www.archives.gov/files/research/rfk/releases/2025/0507/56-la-156_sec_003_ser_06-1968-02-1969-part_3_of_9.pdf#page=31)
- **S29** [美国国家档案馆 · 1968年选举人票统计](https://www.archives.gov/electoral-college/1968)
- **S30** [尼克松总统图书馆：1968年总统竞选](https://www.nixonlibrary.gov/museum/exhibitions/richard-nixon-1968-presidential-campaign-50th-anniversary)
- **S31** [史密森尼国家非裔美国人历史与文化博物馆 · 黑豹党的社会改革与生存计划](https://nmaahc.si.edu/explore/stories/black-panther-party-challenging-police-and-promoting-social-change)
- **S32** [奥克兰公共图书馆 · 免费早餐项目口述与影像](https://oaklandlibrary.org/blogs/post/celebrating-the-black-panther-party-free-breakfast-for-school-children-program/)
- **S33** [Newberry Library · 芝加哥第一代彩虹联盟的形成与档案](https://www.newberry.org/blog/forming-chicagos-first-rainbow-coalition)
- **S34** [美国国家档案馆 · Fred Hampton与William O'Neal相关档案背景](https://www.archives.gov/research/african-americans/individuals/fred-hampton)
- **S35** [伊利诺伊州历史保护档案：黑豹党、线人与突袭资料](https://dnrhistoric.illinois.gov/content/dam/soi/en/web/dnrhistoric/documents/Update_Illinois%20Chapter%20of%20the%20Black%20Panther%20Party%20MPD%20reduced.pdf)
- **S36** [耶鲁大学：纽黑文审判时间线](https://aap68.yale.edu/sites/default/files/new_haven_black_panther_trials_and_may_day_at_yale.pdf)
- **S37** [耶鲁法学院 · 纽黑文黑豹党审判庭审记录](https://documents.law.yale.edu/new-haven-black-panther-trial-transcripts)
- **S38** [耶鲁大学图书馆 · 纽黑文案件的不同被告与审判结果](https://onlineexhibits.library.yale.edu/s/black-panther-may-day/page/10the-trials)
- **S39** [美国国家公园管理局 · 石墙国家纪念地基础档案](https://www.nps.gov/ston/learn/historyculture/upload/STON_Foundation-Document.pdf#page=10)
- **S40** [史密森尼图书馆 · Alondra Nelson：黑豹党与医疗歧视研究](https://www.si.edu/object/body-and-soul-black-panther-party-and-fight-against-medical-discrimination-alondra-nelson%3Asiris_sil_1060366)
- **S41** [弗吉尼亚大学米勒中心 · 柬埔寨与肯特州立大学](https://millercenter.org/the-presidency/educational-resources/nixon-cambodia-and-kent-state)
- **S42** [加州州立大学北岭分校 · 戴维斯获释后的演讲照片](https://digital-collections.csun.edu/digital/collection/Bradley/id/15045/)
- **S43** [加州大学圣克鲁兹分校：戴维斯生平与审判背景](https://campusdirectory.ucsc.edu/cd_detail?uid=aydavis)
- **S44** [美国国家档案馆 · 安吉拉·戴维斯档案](https://www.archives.gov/research/african-americans/individuals/angela-davis)
- **S45** [纽约LGBTQ历史地标项目 · STAR之家与后续互助住房](https://www.nyclgbtsites.org/site/transy-house/)
- **S46** [纽约州公共历史：Johnson与Rivera](https://empirestateplaza.ny.gov/node/3961)
- **S47** [加州大学伯克利分校 / The Berkeley Revolution · 1970年Newton公开信、转载与同性恋解放运动的回应](https://revolution.berkeley.edu/solidarity-black-panther-party/)
- **S48** [Stanford / Clayborne与David Malcolm Carson · 黑豹党的路线分裂、后期转型与衰落概述](https://web.stanford.edu/~ccarson/articles/am_left.htm)
- **S49** [美国国家档案馆：Cleaver](https://www.archives.gov/research/african-americans/individuals/eldridge-cleaver)
- **S50** [内布拉斯加大学林肯分校馆藏 · 1971年10月16日《黑豹》党报：访问中国](https://rozsixties.unl.edu/items/show/636.html)
- **S51** [Barnard College / The Scholar & Feminist Online · 基于档案的1971年黑豹党访华研究](https://sfonline.barnard.edu/between-men-vying-masculinities-in-1970s-u-s-china-relations/2/)
- **S52** [PBS · 纪录片《1971》及米迪亚档案事件](https://www.pbs.org/independentlens/documentaries/1971/)
- **S53** [史密森尼学会 · 杜威峡谷三号行动馆藏](https://www.si.edu/object/nmah_540862)
- **S54** [美国国会记录：1971年作证文本](https://www.govinfo.gov/content/pkg/GPO-CRECB-1971-pt10/pdf/GPO-CRECB-1971-pt10-5-3.pdf)
- **S55** [美国国家档案馆：Bobby Seale生平与1973年选举](https://www.archives.gov/research/african-americans/individuals/bobby-seale)
- **S56** [加州大学伯克利分校口述史馆藏 · Lionel Wilson口述史中的1973年Seale竞选](https://digicoll.lib.berkeley.edu/record/217816/files/wilsoaklandmayor00lionrich.pdf)
- **S57** [旧金山州立大学 / Bay Area Television Archive · 1974年Elaine Brown原始新闻片与竞选、领导任期说明](https://diva.sfsu.edu/bundles/191563)
- **S58** [PBS · 民权运动人物与西尔离党经历](https://www.pbs.org/wgbh/americanexperience/features/eyesontheprize-people-civil-rights-movement-part-2/)
- **S59** [加州大学尔湾分校 · 奥克兰社区学校的记忆与1982年关闭](https://humanities.uci.edu/news/humanities-center-partner-honored)
- **S60** [加州大学伯克利分校 / The Berkeley Revolution · 黑豹党的教育革命与社区学校](https://revolution.berkeley.edu/projects/black-panthers-education-revolution/)
- **S61** [美国国会图书馆 / Civil Rights History Project · Ericka Huggins口述史与学校领导经历](https://www.loc.gov/item/2016655435/)
- **S62** [美国国家档案馆：Newton](https://www.archives.gov/research/african-americans/individuals/huey-newton)
- **S63** [美国国家档案馆 · 向华盛顿进军当天的节目单](https://www.archives.gov/milestone-documents/official-program-for-the-march-on-washington)
- **S64** [美国国家档案馆 · 1964年民权法原件](https://www.archives.gov/milestone-documents/civil-rights-act)
- **S65** [美国国家档案馆 · 1965年投票权法](https://www.archives.gov/milestone-documents/voting-rights-act)
- **S66** [美国国家档案馆 · 国会与投票权法](https://www.archives.gov/legislative/features/voting-rights-1965)
- **S67** [斯坦福大学金研究所 · 洛杉矶瓦茨事件](https://kinginstitute.stanford.edu/watts-rebellion-los-angeles)
- **S68** [美国国家档案馆 · 梅雷迪思与反恐惧进军](https://www.archives.gov/research/african-americans/black-power/sncc/march-against-fear)
- **S69** [斯坦福大学King研究所：Carmichael](https://kinginstitute.stanford.edu/carmichael-stokely)
- **S70** [美国国会图书馆 · 《黑豹》报刊馆藏目录](https://www.loc.gov/item/74008013/)
- **S71** [美国国家美术馆 · Emory Douglas与黑豹党的视觉语言](https://www.nga.gov/artists/35198-emory-douglas)
- **S72** [纽约现代艺术博物馆 · Emory Douglas与《黑豹》党报馆藏页面](https://www.moma.org/artists/70943-emory-douglas)
- **S73** [PBS：Bobby Hutton生平与1968年事件](https://www.pbs.org/hueypnewton/people/people_hutton.html)
- **S74** [PBS · 埃尔德里奇·克利弗生平年表](https://www.pbs.org/hueypnewton/people/people_cleaver.html)
- **S75** [史密森尼美国历史博物馆 · 回望公平住房法](https://americanhistory.si.edu/explore/stories/fair-housing-act-fifty-years-later)
- **S76** [斯坦福大学金研究所 · 贫民运动](https://kinginstitute.stanford.edu/poor-peoples-campaign)
- **S77** [加州大学洛杉矶分校：Carter与Huggins纪念及事件背景](https://www.aap.ucla.edu/events/carter-huggins-day-annual-commemoration/)
- **S78** [加州大学洛杉矶分校 · 1960年代校园纪事](https://newsletter.alumni.ucla.edu/connect/2019/oct/ucla-in-the-1960s/default.htm)
- **S79** [美国国会图书馆 · 纽约黑豹党案法庭速写](https://www.loc.gov/exhibitions/drawing-justice-courtroom-illustrations/about-this-exhibition/political-activists-on-trial/black-panthers-on-trial/)
- **S80** [美国联邦司法中心 · 芝加哥审判与西尔分案](https://www.fjc.gov/sites/default/files/trials/chicago7.pdf#page=16)
- **S81** [杰克逊州立大学 · 吉布斯与格林枪击事件](https://www.jsums.edu/universitycommunications/gibbs-green-shooting-may-15-1970/)
- **S82** [宾夕法尼亚大学藏本 · 制宪运动与费城大会](https://amc.sas.upenn.edu/sites/default/files/uploads/The%20Constitutional%20Bind.pdf#page=72)
- **S83** [天普大学 · 费城大会现场照片](https://digital.library.temple.edu/digital/collection/p15037coll3/id/7525/)
- **S84** [The Harvard Crimson / 1970年当时报道 · Newton在波士顿学院的讲话](https://www.thecrimson.com/article/1970/11/19/huey-newton-speaks-at-boston-college/)
- **S85** [加州大学伯克利分校口述史馆藏 · Ericka Huggins口述史节选：学校与儿童教育](https://revolution.berkeley.edu/assets/Oral-History-of-Ericka-Huggins-excerpt-81-103.pdf)
- **S86** [美国国家医学图书馆 · 1971年伯克利诊所开幕海报](https://www.nlm.nih.gov/exhibition/forallthepeople/popup7.html)
- **S87** [美国国家档案馆 · Elaine Brown：公共项目、领导与性别冲突](https://www.archives.gov/research/african-americans/individuals/elaine-brown)
- **S88** [美国国家档案馆：Brown](https://rediscovering-black-history.blogs.archives.gov/2016/09/27/elaine-brown-leader-and-activist/)
- **S89** [美国退伍军人事务部 · 社区咨询中心沿革](https://www.vetcenter.va.gov/About_US.asp)
- **S90** [美国卫生与公众服务部 · 贝尔蒙报告原文](https://www.hhs.gov/ohrp/sites/default/files/the-belmont-report-508c_FINAL.pdf)
- **S91** [加州大学伯克利分校藏本 · 克纳委员会报告摘要](https://belonging.berkeley.edu/sites/default/files/ARCHIVE/kerner_commission_summary_introduction.pdf#page=8)
- **S92** [美国总统文献项目 · 1968年第11403号行政令](https://www.presidency.ucsb.edu/documents/executive-order-11403-providing-for-the-restoration-law-and-order-the-washington)
- **S93** [弗吉尼亚大学米勒中心 · 尼克松1970年4月30日讲话](https://millercenter.org/the-presidency/presidential-speeches/april-30-1970-address-nation-situation-southeast-asia)
- **S94** [美国国家档案馆 · 第11246号行政令历史文本](https://www.archives.gov/federal-register/codification/executive-order/11246.html)
- **S95** [美国国会图书馆 · 历史上的5月31日](https://www.loc.gov/item/today-in-history/may-31/)
- **S96** [纽伯里图书馆 · 彩虹联盟传单、徽章与新闻照片](https://archives.newberry.org/repositories/2/resources/1408)
- **S97** [费城审计长办公室 · 1985年行动回顾](https://controller.phila.gov/wp-content/uploads/2021/01/Civil-Unrest-Report-Final.pdf#page=77)
- **S98** [斯坦福大学课程资料 · 1972年美联社报道节选](https://web.stanford.edu/class/cs384/slides/384-lec2.irb.pdf#page=6)
- **S99** [美国国家公园管理局 · 格林伍德灾后救济与重建调查](https://irma.nps.gov/DataStore/FileSource/Get/2203524?filename=NPS_2005_TulsaRaceRiotReconnaissanceSurveyFinal.pdf#page=33)
- **S100** [PBS《第一代彩虹联盟》· 芝加哥社区组织初次会面影像](https://www.pbs.org/video/unlikely-allies-first-rainbow-coalition-lj5fue/)
- **S101** [PBS《Eyes on the Prize》· 奥尼尔访谈与芝加哥突袭记录](https://cgi.pbs.org/wgbh/amex/eyesontheprize/about/pt_206.html)
- **S102** [肯特州立大学图书馆 · 5月4日校园枪击时间线](https://www.library.kent.edu/special-collections-and-archives/may-4-chronology)
- **S103** [《时代》周刊 · 牛顿案两次重审与撤诉](https://time.com/archive/6839414/the-nation-huey-newton-freed/)
- **S104** [越战老兵反战组织 · 杜威峡谷三号行动逐日回顾](https://vvaw.org/veteran/article/?id=3004&print=yes)
- **S105** [《黑豹》党报 · 1972年奥克兰选民登记与食品发放公告](https://revolution.berkeley.edu/assets/Image-10.pdf#page=7)
- **S106** [美国国家公园管理局 · 塞尔玛“血腥星期日”纪事](https://home.nps.gov/semo/learn/historyculture/bloody-sunday.htm/index.htm)
- **S107** [旧金山州立大学电视档案 · 1968年4月12日赫顿葬礼与法院外集会](https://library.sfsu.edu/bata-db/bobby-huttons-funeral-kron-tv)
- **S108** [美国国家档案馆 · 美军进入柬埔寨及此前的秘密轰炸](https://visit.archives.gov/whats-on/explore-exhibits/episode-9-crossing-cambodia)

原对话中的不可移植引用标记已移除，改为上述可访问链接；链接仅支持各自注明的史实，不为虚构剧情背书。\r
\r
## 新增人物C59：Clarence与独立黑人建制派网络\r
\r
Redmond出生于1931年的美国南方，幼年随家人迁入新迦太基。父亲在铁路与货运系统谋生，母亲靠洗衣、清洁和教会互助撑起家庭。他见过有手艺的人因肤色进不了工会，也见过邻居为了一个市政职位反复找中间人递话；由此相信政治必须落实到工资、学校和公共服务。出生年份与家庭经历均为本作原创设定。\r
\r
他通过夜校继续学习，做过社区文书和青年辅导工作。1960年代初，他参与反隔离示威、选民登记和教会组织的法律援助，熟悉街头动员的勇气，也亲眼看过游行结束后居民继续被房租和失业困住。1963年故事开场时，他32岁，仍是会替人填写表格、联系学校和寻找律师的基层组织者。\r
\r
1965—1967年，他发展的黑人公民进步委员会（Black Civic Progress Council，BCPC）逐步形成独立的社区组织与选举网络：帮助培训青年、联系雇主、申请公开岗位，也为地方竞选协调支持。他与Bellandi政治机器建立长期合作，双方通过学校、就业和选民动员开展政治协商。BCPC不是家族的内部机构，组织、人事与社区支持基础不从属于Bellandi。\r
\r
M04中，Simone最初接触的人就是Clarence。她先进入他的独立社区服务处，看见商户与工人的诉求，再根据具体事务接触他与Bellandi之间的商业和市政合作渠道。他给Simone一件需要街头判断的工作，同时观察她能否守住约定、处理居民损失。Simone先认识这位独立的黑人社区组织者，随后才理解他与家族之间既密切又需要协商的政治关系。\r
\r
1967年，他依靠黑人选民网络、自身民权资历与包括Bellandi在内的政治盟友支持当选市议员。M22由他安排Simone参加正式市政会谈，才把她引到Bellandi Jr.与Sr.面前。他可以争取家族资源，也以独立选票与社区信誉议价；市议员身份让服务、预算与政治合作同时进入公开问责范围。\r
\r
他的权力来自提出议案、争取委员会支持、推动预算表决和组织选票。他会为学校修缮、反歧视招聘与青年培训谈判，也愿意与Bellandi市政机器交换有限支持。一次妥协可能真的保住一批岗位，却也使某个承包商获得更多接近权力的机会。他的难题，是居民如何继续监督那些以帮助居民为名形成的政治关系。\r
\r
他尊重Trey的社区建设，也承认Franklin比自己更能组织未被制度接纳的人；但他担心独立财政与居民议会逐渐构成不向全市选民负责的权力。Trey则担心市政资助会把社区组织变成拨款制度的附属。双方的分歧涉及所有权、代表资格与问责方式，不能化约为某一方更愿意帮助黑人。\r
\r
Robert的选举主张使两人拥有共同语言，却保留重要差别：Redmond希望在既有政党与市议会中扩大黑人代表权，Robert仍要求合作经济、广泛阶级联盟和对组织权力的约束。M51中，Redmond可以在会前提供选民和预算材料，不参加PLP内部表决；Robert方案被否决、仍留在新迦太基的固定情节保持。\r
\r
最后革命使他必须选择自己的公共承诺能承受多少政治风险。R4中，他可能支持有公开纲领、审计与民选问责的联合政府；R5中，他拒绝承认以双重权力取代现有选举授权的临时政权，同时反对不受监督的军事镇压。组织覆灭后，他仍可能为诊所、就业项目和被拘留居民奔走，也必须面对幸存者对其妥协的质问。他的最终选举前途不预先定为市长。\r
\r
**固定接触与归属：** M04先接触Clarence的独立服务网络；M22再由他引介Bellandi Jr.、Sr.的正式市政会谈。Clarence及BCPC独立于Bellandi，双方保持密切政治合作。Simone属于PLP，不列入家族势力；E06为组织覆灭后进入政商合作网络的候选个人去向。

<!-- GAMEPLAY_FOUNDATIONS_START -->

<a id="conversation-foundations"></a>

## ALL POWER · 基础文档与前序讨论基线\r
\r
> © 2026 Pannic17。保留所有权利。原创剧情未经书面授权不得复制、改编或再发布；法定例外及平台权限见项目LICENSE。\r
\r
整理日期：2026-12-08。本文把先前ChatGPT讨论、用户明确修订和当前项目资料整理为继续设计时的共同基线。它不是原始聊天逐字转录，也不把旧助手提议自动升级为用户定稿。\r
\r
### 资料的层级与读取范围\r
\r
发生冲突时，依次采用：用户最新明确要求、现行固定设定与专项定稿、当前任务正文、未被推翻的旧版设计方向。新机制中的等级、结算和展示方式均为本次建议，尚未成为已批准的平衡参数。\r
\r
| 来源 | 本次实际保存的范围 | 使用方式 |\r
|---|---|---|\r
| 介绍黑豹党发展史，conversationId 6b121604-f748-83ec-b63c-3c6321ae356b | 读取接口返回5组问答；V3、V4、V5三条长回复在20000字符处截断 | 保留原文和缺口，不推定未返回内容 |\r
| V1.0共享回复 | 从分享页首标题到末段的17269字符可见正文 | 保存排版阅读版及逐字符TXT；交互图仅保存可见说明和当时示例值 |\r
| Robert离城时点专门修订 | 对应用户要求与可返回完整回复 | 优先于V3及其他旧稿的提前离城情节 |\r
| 用户补充的V5.0后半部 | 第六、七幕、五路线、尾声、历史索引与反派收束 | 单独标记为用户补充，不冒充接口返回原文 |\r
| 当前工作对话与项目文件 | 城市、人物、警务、Clarence及视觉等已实施修订 | 以SETTING_DECISIONS和当前数据文件的最新记录为准 |\r
\r
原始材料只保存在本地references/chatgpt-local/，该目录已被Git忽略；公开文档只收录与设计有关的整理内容。V2.0及更早未返回消息仍缺失。共享页是一条回复，不能称为整个原会话的完整导出。\r
\r
### 游戏的基本承诺\r
\r
ALL POWER是一部以开放世界犯罪动作为起点、逐步进入社区建设与政治群像的作品。玩家需要有可以驾驶、工作、购物、交友和生活的城市，而不是始终处于战争状态的关卡集合。\r
\r
Simone从相信金钱、武力与私人忠诚，走向组织公共生活。玩家的重要成长，是逐渐发现哪些权力属于自己，哪些必须由居民、工人和盟友共同决定。党内领袖、Vivian、Audrey、Leon及其他组织各有主动性，不能成为等待玩家购买的功能NPC。\r
\r
城市变化要能被生活直接体现：商店重新营业、居民获得住房、朋友改变职业、诊所接受患者、群众开始或停止参与会议。数字必须落实为这些可观察的变化。\r
\r
### V1.0已提出的系统方向\r
\r
V1.0明确提出Political Surveillance独立于普通犯罪通缉，并列出以下十项终章变量。保留其概念，不沿用旧模拟器中未经平衡的示例值或未知计算公式。\r
\r
| 原变量 | 保留的含义 | 在新系统中的位置 |\r
|---|---|---|\r
| Popular Support | 群众支持与政治合法性 | 各社区对Simone及PLP的具体信任，依法治理另需制度授权 |\r
| Economic Autonomy | 共同体独立生产能力 | 持续供给、设施运行与外部资金依赖形成的派生状态 |\r
| Democracy | 民主参与及权力约束 | 预算、问责、代表会议与可执行规则 |\r
| Solidarity | 跨社区、跨族裔合作 | 联盟成员之间的承诺和实际合作 |\r
| Organizational Integrity | 组织内部信任与完整性 | 人员、账目、程序及领导权变化中的协同能力 |\r
| Armed Strength | 动作与危机承受能力 | 可用行动人员、装备、训练与任务中的保护能力 |\r
| Criminal Dependency | 对地下经济的依赖 | 维持基本运作所需的地下收入与相关权力约束 |\r
| Surveillance | 政府监控与政治干预 | 各机构的政治调查与观察状态 |\r
| Evidence | 对Black Winter掌握的证据 | 按具体案件核验的证据与公开进度 |\r
| National Influence | 城市以外的社会影响力 | 新闻、募款、外部组织声援等明确事件，低频汇总展示 |\r
\r
旧版还提出：第一次建设从犯罪收入和外部捐助逐渐转向自主生产；接受Bellandi支持可能加快建设，也改变经济自主；灾难毁坏物质设施，却不必清空社会关系与知识；失去Franklin后，联盟能否继续运转取决于制度和接班能力；群众可以否决Simone的提案。\r
\r
这些方向构成资源机制的依据。它们不意味着本次已决定所有价格、增长速度、终章阈值或历史事件的可取消条件。\r
\r
### 最新叙事约束\r
\r
| 项目 | 当前基线 | 对机制的限制 |\r
|---|---|---|\r
| 时间与地点 | 1963—1972年，新迦太基，虚构哥伦比亚州 | 使用当时的通信、交通、商业及行政条件；不加入现代手机定位系统 |\r
| Simone | 非裔跨性别女性，1963年21岁，行动事务部长 | 不是最高精神领袖；所有正式结局存活，不可用声望直接升为全城统治者 |\r
| Robert | Two Lines后淡出核心但留城，Trey死后再度接管 | 好感、金钱或路线分数不能让他提前离城；E01才完成好莱坞归宿 |\r
| Franklin与Trey | 两人死亡为固定主线 | 建设成果影响救援、继承、遗产与后续生活，不可花钱取消固定悲剧 |\r
| O'Connor | 长期伙伴，M56才被证据揭穿 | 监视UI不能提前泄露其真实身份；不能靠反复询问刷出确证 |\r
| Vivian与Audrey | 各有独立行动及判断 | 患者隐私、医学结论、发表时点和政治立场不由Simone购买 |\r
| M63与M64 | 五条互斥革命高点，随后统一PLP覆灭 | 不设置刷满所有数值即可永久保党的隐藏胜利 |\r
| 任务规模 | 64主线、21分支、8尾声候选、7故事线 | 新机制嵌入已有任务，不自动增加主线任务 |\r
| 历史边界 | 真实人物与事件另列，游戏人物与阴谋为虚构 | 机制不是历史事实；真实塔斯基吉研究不应被描写为主动感染实验 |\r
\r
旧版V1.0中的1971年终章、Elijah Crawford、Marcus X、Simone可能死亡、革命永久存续等不能覆盖当前设定。V3及部分旧稿中Robert先去好莱坞、再回来或拒绝接管的内容，同样已被用户明确修订。\r
\r
### 角色与权力分工\r
\r
| 人物或团体 | 主要权力基础 | 应如何进入资源系统 |\r
|---|---|---|\r
| Trey | 理论方向、最高领导权与政治威望 | 提出路线和整顿要求；威望不能替代本地供给与居民授权 |\r
| Robert | 行政、账目、组织纪律和制度责任 | 协调预算及履职，司法压力会占用时间和管理能力 |\r
| Franklin | 社区工作、公共财政及群众联盟 | 将服务、居民信任和组织合作连成长期网络 |\r
| Ed | 早期街头力量与地下经济 | 与Simone参与警察局袭击，流亡古巴后失去国内控制 |\r
| Evelyn Brooks | 女工、性少数住户及政治联络 | 灾后与Robert、Franklin共同领导，M42协调公开事务 |\r
| Simone | 行动、建设与接手的地下势力 | 承担跨系统选择，个人财富与公共权力可以分离 |\r
| Vivian、Helen、患者 | 医疗、调查及身体自主 | 决定专业合作与资料使用边界 |\r
| Audrey | 独立思想、大学网络、司法及群众合作 | 可支持也可公开反对PLP，不是党内下属 |\r
| Leon及老兵组织 | 退伍经历、互助与具体公共诉求 | 工作、住房、医疗和反战合作形成长期关系 |\r
| Clarence与独立黑人建制派网络 | 选民服务、社区组织与民选代表权 | M04先接触Clarence，M22由其引介Bellandi；合作不构成家族隶属 |\r
| Bellandi家族 | 地方政党、商业及市政关系 | 与黑人建制派密切协作；家族资源与社区选民基础分别接受各自问责 |\r
\r
Simone属于黑豹解放党，不列入Bellandi家族势力，也不因与Clarence合作而加入BCPC。M04的最初联系与M22的家族引介分别发生；E04的政治和解通路及E06的独立掮客身份仍是条件性个人结局，不能反推早年家族归属。\r
\r
Clarence及BCPC是独立的黑人建制派网络，与Bellandi家族保持密切政治合作，但不从属于家族。他有自身民权经历和社区支持，不预定成为市长。角色目录将两类人归为地方政治势力，并分别维护底层归属；黑人建制派可在后续设定中增加角色。其体态采用最新丰满肖像，不能退回早期外观。\r
\r
FBI、NCPD、县警、州警、检方、州政府、国民警卫队与联邦军队分别拥有职责和权限。人物目录把FBI与所有警察合在一个展示分区，不代表他们共享实时情报或一条指挥链；县警和州警在势力页依附州政府展示，同样不能抹去具体机构责任。\r
\r
### 七条故事线如何共同驱动系统\r
\r
| 故事线 | 核心机制问题 |\r
|---|---|\r
| Simone与五位领导人 | 私人能力如何转化为公共制度，组织如何承受更迭 |\r
| Vivian与Caldwell | 信任、证据、医疗独立与公开责任 |\r
| Franklin与O'Connor | 人际信任与信息暴露并不相同 |\r
| Robert与Harrington | 政治追诉、真实伤害与行政责任必须分别回应 |\r
| Leon与Hargrove | 参军、就业、医疗及抗议怎样进入城市危机 |\r
| Simone与Bellandi家族 | 私人政商影响力可以在党的支持流失后继续存在 |\r
| Trey与Hale | 守法与降低犯罪并不保证免于政治监视 |\r
\r
### 文档与网站的现行约定\r
\r
网站采用Vue、Vite、TypeScript及Router，数据与组件分离；主色为#2C2C2C与柔和红。图片可以倾斜，纯文字保持水平。人物关系放在个人页最下方；肖像背景按群体分色，网页卡片仍统一。\r
\r
基础设定独立于城市介绍。党派页包含领导权更迭；其他势力合在一页。市旗、州旗在城市页只作装饰。\r
\r
逐幕剧情与不同故事线概览均采用每项一张封面的明信片布局，保留简介和入口；完整图组与剧情在详情页。序章、七幕和尾声共9组30张，七条故事线各3张，共21张。英文名称中的撇号使用ASCII '。\r
\r
### 继续维护的方式\r
\r
先查本文和SETTING_DECISIONS，再查对应任务及人物文件；需要追溯措辞时查本地聊天档案。出现新修订时注明来源和被替代的旧方案，不在原始聊天档案里改写历史。\r
\r
游戏资源机制的完整提案见GAMEPLAY_SYSTEMS.md。本文确认的是设计依据与现行边界；新机制需经用户审阅，不能因写入基础文档就假定全部通过。\r
\r
### 最新导航与主角阅读入口\r
\r
2026-12-08用户进一步将侧栏重整为A游戏设定、B人物档案、C势力介绍、D剧情介绍、E资料参考五组，共14个二级栏目。B1主角介绍独立为/protagonist；B2角色档案保留其他58名角色。主角的完整身份、背景、人物变化与生活设定集中在专页，人物关系放在最末尾；旧地址继续跳转。本项覆盖前序对话中将Simone放在角色目录最上方的展示方式，不改动其剧情身份与固定命运。

<a id="resource-systems"></a>

## ALL POWER · 游戏资源与机制系统提案 V1.1\r
\r
> © 2026 Pannic17。保留所有权利。原创剧情未经书面授权不得复制、改编或再发布；法定例外及平台权限见项目LICENSE。\r
\r
日期：2026-12-08。状态：设计讨论稿。依据前序V1.0的十项系统变量、V3—V5叙事及当前用户修订整理。本稿定义各系统的因果、职责和可观察结果，不设定未经讨论的价格、增长曲线与终章硬阈值。文中的等级为建议的玩法表达，不是现有程序或历史行政程序。\r
\r
2026-12-09用户最新机制覆盖旧稿：通缉参考GTA，为0—5星即时追捕反馈，结束后归零，不生成犯罪记录。1—3星对声望仅有极轻微负面影响，4—5星会推高政治监视；具体权重未定。三项各有作用但并非完全独立，网页仅说明影响方向，选择器互不覆盖。旧稿保留案卷、身份和证据的解释不再用于可玩通缉；法庭与政治追诉只在明确剧情中发生，不作为常驻资源。\r
\r
### 1. 核心体验\r
\r
游戏的主要循环是：完成行动与交涉，获得先进入个人资金的收入、技能和合作机会；由玩家把个人资金转入组织资金，投入能持续运作的公共服务；服务改变居民的生活及对人的信任；信任产生志愿者、合作和政治动员；组织越能独立运转，也可能越受到既有权力的关注；玩家再通过制度、供应安排、联盟和公共问责承受压力。\r
\r
始终保留另一条路径：Simone也可以积累私人资产、商业关系和街头影响力。资产、技能和具体关系不自动转化为社区支持，也不是另一条个人声望；监视与声望由主角和政党共用。组织覆灭不自动清空她的一切。\r
\r
设计要允许出现四种有意义的状态：有钱却没人信任；群众支持强却财政困难；守法却受到政治调查；个人关系很好但统一组织仍然解体。\r
\r
### 2. 系统总览：什么能花，什么必须维持，什么需要回应\r
\r
| 系统 | 记录什么 | 主要尺度 | 玩家得到的能力 | 关键约束 |\r
|---|---|---|---|---|\r
| 金钱系统 | 个人资金、组织资金及组织支出用途 | 两类资金，项目预算归入组织支出 | 个人消费、社区建设和活动组织 | 收入先入个人，剧情要求的组织筹款须完成 |\r
| 社会关系 | 信任、利益合作、承诺与分歧 | 具体人物和组织 | 接触人、办事、协商、获得有限支持 | 关系不是可兑换一切的人情点 |\r
| 人民声望 | 社区人民对Simone与PLP的信任和支持 | 唯一1—5级数值 | 志愿参与、居民议事、共同维护与互助韧性 | 其他势力只改变评价，实质合作另靠关系、承诺与剧情 |\r
| 社区能力 | 设施、人手、供应及治理规则 | 每个项目及其网络 | 食品、医疗、住房、就业和危机承受力 | 房屋建成不等于项目有效运作 |\r
| 组织协同 | 账目、纪律、接班、信息和议事执行 | 党内及跨社区协调 | 执行复杂计划、应对领导权变化 | 集中服从不自动等于组织完整 |\r
| 联盟承诺 | 各团体承诺什么、交换什么、谁授权 | 工会、学生、社区、老兵等 | 共同动员及市政治理的基础 | 一个领袖的好感不能代替全组织决定 |\r
| 现场通缉 | 当前追捕强度与警力响应 | 当前行动的0—5星 | 直接影响移动、任务和交战 | 追捕归零不留犯罪记录；低星微影响声望，高星推高监视 |\r
| 政治监视 | Simone与PLP共用的已知政治关注状态 | 共用等级，各机构职责与信息分别叙述 | 影响联络压力、活动条件和政治事件 | 不分个人或政党，不按犯罪多少或道德好坏简单计算 |\r
| 剧情司法程序 | 任务指定的指控、法庭及自由处境 | 相应任务及当事人 | 表现既定政治追诉、审判和法律尾声 | 不属于常驻资源，不由普通通缉生成 |\r
| 证据与公共影响 | 什么被证实、谁同意公开、谁能接触公众 | 各调查线及外部支持网络 | 改变争议、法律与政治回应 | 曝光不自动结束压制或洗清所有行为 |\r
\r
原版十项变量中的经济自主、犯罪依赖、民主、团结、武装实力、全国影响力，分别由这些具体记录派生。界面不必再铺十条能互相兑换的总进度条。上表的剧情司法程序仅作叙事对照，不是第十条常驻资源或日常犯罪记录。\r
\r
### 3. 金钱：个人资金与组织资金\r
\r
世界中使用同一种美元货币，界面只区分个人资金和组织资金两类余额。所有赚取到的钱先进入个人资金，不按任务、工作、经营或其他来源自动分入组织。\r
\r
**个人资金**记录玩家赚取的收入与个人消费。生活、服装、交通、个人装备等支出从这里支付；玩家也可以自由选择金额转入组织资金。未转入组织的钱仍留在个人资金中。\r
\r
**组织资金**由玩家从个人资金转入，用于社区建设和活动组织，包括设施建设维修、公共服务运营，以及活动所需的场地、交通、物资和相关人员开支。组织资金不作为个人消费余额；项目预算和用途记录属于组织支出管理，不另设“公共项目资金”这一第三个钱包。\r
\r
**剧情筹款**是明确的任务条件。剧情提出组织筹款要求时，未完成该节点条件就不能继续推进；只有个人余额而未完成组织筹款，不算达标。玩家需要继续赚取收入并按任务要求转入组织。除此之外，额外转入多少由玩家选择，不自动按比例抽走日常收入。\r
\r
筹款只满足剧情的资金条件，不能代替其他任务目标、专业人员、供给与共同授权。具体金额、检查时点和任务支出安排由关卡说明，本稿不补定正式门槛，不把阅读示例金额绑定既有任务，也不增加反向提现、利息或自动抽成。\r
\r
两类余额不取消实际资产权属。住房合作社、诊所和居民共同资产仍按自身授权、用途条件与专业规则使用；组织支出支持项目，不自动买下居民与医护的决定权。M11等建党前的投入可使用筹备中的组织资金／公共活动预算，不把M12建党提前。\r
\r
每笔收入和组织支出可以保留来源、用途及已作出的承诺，作为预算和责任记录，不是犯罪档案。地下收入投入供餐会改善当期资源，但真实受害者损失不会因转账而消失；普通通缉仍不产生犯罪记录。\r
\r
金钱流转为：**赚取收入 → 个人资金 → 玩家决定转入组织资金 → 社区建设／活动组织**。个人消费从个人资金直接支付；剧情筹款不足则停留在相应任务节点。余额和建设运行能力分别判断，有钱仍不能替代合格人手与稳定供应。\r
\r
### 4. 收入路线与依赖\r
\r
下表由玩家赚取或取得的可玩金钱收入，均先进入个人资金，再由玩家转入组织；实物支持、合作承诺和资产权属仍按各自条件处理，不作为另一种资金余额。\r
\r
| 收入来源 | 直接好处 | 长期成本或限制 |\r
|---|---|---|\r
| 个人工作、任务报酬、合法经营 | 先入个人资金，可消费或转入组织 | 时间、租金、人手及经营风险 |\r
| 地下经济及犯罪任务 | 某些机会短期现金较高 | 即时追捕、受害者损失、经营冲突与可能的居民疏远；特殊司法情节由任务明确安排 |\r
| 居民和外部捐助 | 体现已有社会联系，可支持公共服务 | 数量有限、用途约定、捐助者有自身处境 |\r
| 合作社经营盈余 | 建立可持续供给和共同所有权 | 需要工人、市场、设备、工资及可执行的分配规则 |\r
| 市政合作与资助 | 快速扩大服务或修复设施 | 审计、用途、政治谈判和政策变化 |\r
| Bellandi及其他商业网络 | 提供承包、运输、职位或谈判通路 | 有限授权、利益交换及可能的产权和政治依赖 |\r
\r
犯罪依赖看的是维持基本运作有多大程度依靠地下资金及其控制者，不是简单累计一生犯罪所得。即使银行余额很多，只要日常运营离不开某个地下势力，依赖仍然可能很高。\r
\r
经济自主看持续供给、可替代供应、资产权属和决策能力。接受一次有限公共资助不自动失去自主，拒绝所有外部合作也不自动获得自主。\r
\r
### 5. 社会关系：信任、利益和承诺分别记录\r
\r
每个重要联系人记录四项内容：彼此经历形成的信任；现实利益是否一致；尚未履行的具体承诺；对方能提供什么及其边界。玩家看到人物态度、承诺清单和具体反馈，不必看到后台的所有数值。\r
\r
信任是能否长期合作的判断，不应每次请求帮助就像弹药一样扣一点。一次请求消耗的是对方的时间、政治风险、资金或承诺额度；反复利用而不回报，才会逐渐损害关系。\r
\r
私人信任、具体利益与承诺仍属于人物关系，不是另一条个人声望等级。某人可以仍然喜欢Simone，却拒绝支持灾后地下经济扩张时期的具体方案；工会代表也可以尊重她，却没有获得成员授权参加最后革命。这些人物态度与行动条件不把共享社区声望拆为个人和政党两套。\r
\r
威胁形成的服从单独标为被迫合作。掌握不利材料也不意味着对方信任玩家，更不能直接转换为群众支持。\r
\r
Clarence能安排接触、讨论岗位和争取有限市政合作，不能代替全市议会、检方或联邦机构作决定。Ellis能提供本人知情范围内的记录，不能一人清除FBI全部档案。Vivian能拒绝交出患者资料，Audrey能批评玩家的方案。\r
\r
人物关系应通过共同工作、守约、解释冲突、承担责任和接受拒绝发展，不采用给所有人反复送礼就能解决政治分歧的规则。\r
\r
### 6. 人民声望：信任、支持与参与\r
\r
Simone与PLP共用一个人民声望等级，主要表示社区人民的信任、支持和参与意愿，不按地区、群体或对象分值。它直接服务于社区玩法；联盟教育、政府商业与FBI警方仅对这一群众基础形成评价，不因声望提供场地、合同、会谈、雇佣或执法便利。具体人物的私人信任、利益与承诺仍属于人物关系，不另生成个人声望。\r
\r
声望英文为COMMUNITY REPUTATION，只有一组1—5级图标，最低和默认均为1级；重复点击保持，不设0级按钮或选中外框。五级为戒备、初步认可、获得支持、广泛支持与人民声望峰值。读者选择一次等级，先看社区实际后果，再看其他势力的评价与可能的政治监视风险。\r
\r
M34轰炸之后仍是已确认固定节点：监视1级、人民声望5级。高声望可能增加监视的一般风险说明不覆盖这一快照。人民支持不恢复被毁设施和住房，不取消灾后救援，也不代表政府警方转为友好、政治结盟、司法豁免或后续固定悲剧失效。\r
\r
| 后果中的群体 | 人民声望提高时的具体作用或评价 | 边界 |\r
|---|---|---|\r
| 社区内 | 居民更愿轮值、提供技能、参加议事；高声望下互助更可靠，部分项目可在主角离开时继续运行 | 不强迫入党，不取消隐私、退出权，也不替代物资和专业人员 |\r
| 联盟内和教育业 | 更认真看待组织的群众基础与代表性 | 只改变评价；课程、学校场地与联合行动靠独立关系和授权，不由声望解锁 |\r
| 政府和商业 | 评估其群众影响；部分执政者可能把广泛支持和自治能力视为统治威胁 | 不自动改善供应、合同、融资、雇佣或正式会谈，各方仍有独立利益 |\r
| FBI和警方 | 更重视其群众基础和政治动员能力，也可能将其视为重点威胁来评估 | 高声望不使执法友好、不提供协助、优待、免罪或调查便利 |\r
\r
这些是同一人民声望下的不同后果，不是四个等级。社区支持产生真实参与，其余三类主要改变印象与判断；具体帮助需要独立关系、利益、承诺和剧情条件，不能用人民声望代替。个人分歧继续由关系和剧情说明，不增设隐藏群体声望条。\r
\r
声望不是可花掉的货币。合作需要时间、人手、资源和有效授权；高声望不能命令居民、盟友、学校、官员或企业，认可具体项目不等于支持全部政治路线。\r
\r
监视是一项独立的共享等级，主要说明政府和商业、FBI和警方的反应。社区、联盟和教育界不是统一监视机构，也不因监视升高自动扣声望。外部压力确实影响服务时，可通过具体停供、场地或人员事件表现，由实际处境解释各方态度。\r
\r
高人民声望可能带来另一种压力：广泛支持、政治动员与自主治理能力可能被部分执政者视为对既有统治的威胁，从而提高政治监视。这不是犯罪惩罚，也不表示公共服务违法。它是可能的因果，不是每升一级就加监视的公式；网页选择声望仍不改监视读数。\r
\r
每级monitoringImpact解释这一风险：1—2级的单独政治影响通常较小，但不承诺无人调查；3级的稳定支持开始可能引起注意；4—5级的广泛群众基础和自治能力可能引起更强政治关注。是否升高由具体情境与剧情决定，M34固定1／5保持。\r
\r
1—3星通缉对统一声望只有极轻微负面影响，通常不改变完整等级，具体权重未定。实际伤害和失约另行表现，不与低星反馈合成固定重罚。控件只供手动阅读，选择通缉或监视不自动改变声望。\r
\r
伤害记录不能靠捐款立即抵消。恢复关系需要停止伤害、回应具体损失、追究责任和持续修复；受害者仍然可以拒绝和解。\r
\r
#### 人民声望如何提高、为什么降低\r
\r
| 方向 | 具体原因 → 变化 | 来源 |\r
|---|---|---|\r
| 提高 | 持续可靠的供餐、医疗、教育和生活支持改善居民处境，逐渐积累信任与参与意愿 | 玩家行动 |\r
| 提高 | 兑现承诺、回应投诉、公开账目和接受监督，让居民感到诉求得到回应，愿意继续支持 | 玩家行动 |\r
| 提高 | 停止伤害、补救真实损失并追究责任，经过持续守约才能逐步修复受损信任 | 玩家行动 |\r
| 提高 | 具体救援提供实际帮助，明确剧情中的群众声援可提高声望；M34达到5级是已确认节点 | 剧情节点 |\r
| 降低 | 伤害、勒索或威胁人民造成真实损失，破坏信任与自愿支持 | 玩家行动 |\r
| 降低 | 挪用公共资金、私占共同资产或擅用居民资料，侵害服务与授权基础 | 玩家行动 |\r
| 降低 | 因自身失责反复失约、项目停摆，却拒绝解释、调整和补救，使居民撤回支持 | 玩家行动 |\r
| 降低 | 真实党内伤害发生后掩饰、纵容或拒绝追责，使居民不再相信组织承担责任 | 剧情节点 |\r
\r
声望取决于居民持续的实际经验。积累与修复通常跨多次服务、守约和问责，不设固定加减分、等待天数或捐款兑换率。不因单纯被监视、受压或被迫停办就自动下降，也不因受迫害自动获得支持；外部压制造成的中断与自身失责后拒不补救要区分。宣传、一次捐款和掩盖伤害不能替代长期修复。\r
\r
### 7. 社区能力：从建筑升级改为持续运作\r
\r
每个项目都检查四个基础：可用空间与设备、合适的人手、持续供应、可执行的管理及问责规则。最缺的一环决定当前瓶颈，不能用十间空房抵消完全没有医生。\r
\r
| 项目 | 主要需求 | 运行后产生什么 |\r
|---|---|---|\r
| 食堂及供餐 | 食品、厨房、轮值人员、稳定运输 | 实际供餐、居民接触和合作机会 |\r
| 诊所 | 合格医疗人员、物资、空间及独立判断 | 照护、健康服务与患者自愿建立的联系 |\r
| 互助住房 | 房屋、维修、租住安排和共同生活规则 | 安居、恢复工作及邻里关系 |\r
| 学校与文化项目 | 教师、场所、材料及持续参与 | 技能、公共讨论和文化生活 |\r
| 合作商店、修理厂与生产 | 设备、技能、供货、市场和分配制度 | 岗位、维修、产品及可分配盈余 |\r
\r
设施首先服务居民，不是点击领取无限金钱和声望的机器。服务需求、供给和参与者时间都有上限，重复建设应根据实际缺口产生收益，不能无限刷同一批人的感谢。\r
\r
志愿者有技能、家庭、工作及休息需要。同一人在同一时段不能同时出现在供餐、医疗和武装任务中。专业岗位不能用普通人数替代。\r
\r
培养本地管理、替代供应和公开账目会降低对Simone个人的依赖。社区越能在玩家离开时继续运转，制度建设就越有意义。\r
\r
### 8. 民主、组织协同与联盟\r
\r
民主以能执行的规则体现：谁能提案、谁能查看账目、代表如何产生、谁能申诉、领导者能否被否决。花钱建一间议事厅不自动完成民主制度。\r
\r
组织协同反映账目、职责、训练、通信和接班。Trey的政治威望可以暂时促成合作，却不能凭空提供药品，也不能使所有部门永久放弃争议。\r
\r
联盟不等于党内下属。对每个重要团体记录共同目标、具体承诺、代表权限和退出条件。联盟凝聚是这些关系在当前议题下的综合状态，不是另一个可以用资金直接加满的好感条。\r
\r
规则越透明，协调可能需要更多前期时间，但成员知道如何处理争议。强行统一短期行动可能更快，同时增加对个人命令的依赖。两者的代价在任务中体现，不把民主简单写成统一的效率惩罚。\r
\r
Franklin死亡后，已有培训、互相认识的联络人和公开程序能帮助联盟继续运作；仍然无法消除失去他的悲剧。Robert受司法牵制时，可以授权并分担工作，但不能因此取消对应主线事件。\r
\r
### 9. 现场通缉：GTA式即时追捕\r
\r
通缉采用0—5星，直接表现眼前的警力与追逐强度。目击、报警、冲突和持续破坏可以触发或提高星级；脱离警方视线并度过搜寻阶段后，当前追捕结束、星级归零，玩家恢复自由行动。\r
\r
| 星级 | 现场状态 | 对其他系统的影响 |\r
|---|---|---|\r
| 0 | 没有当前追捕，自由探索和筹备 | 不增加本次追捕影响；原有政治关注和社区评价保留 |\r
| 1 | 附近警察警觉、接近或短距离追逐 | 仅对相关声望产生极轻微负面影响 |\r
| 2 | 巡逻警力增援，警车追击并展开区域搜寻 | 仅对相关声望产生极轻微负面影响 |\r
| 3 | 强化追捕，移动和任务通路更受干扰 | 仅对相关声望产生极轻微负面影响 |\r
| 4 | 多单位围捕，封锁和拦截增加 | 推高政治监视，具体增长量未定 |\r
| 5 | 最高强度的全面围堵 | 推高政治监视，不自动出动军队或开启终章 |\r
\r
可玩通缉不保留长期犯罪记录，不累计未决案卷、身份标记或证据链。追捕归零后，不要求玩家再清理本次追捕的犯罪档案。高星带来的政治关注及已经形成的居民评价可以延续，这不等于保留犯罪记录。\r
\r
1—3星的声望影响非常小，不能把一次普通追捕写成居民态度大幅翻转。实际造成的居民伤害、损失和长期失约仍按各自事件表现。4—5星会把大规模街头行动带入更强的政治关注，但不把星级转换为特定线人的身份提示。\r
\r
F1将监视与声望各用一张主卡展示，后果中区分相关群体反应；通缉说明单独保留。各项只显示1—5图标，再次点击当前通缉星级归零，监视与声望重复点击保持。两张主卡下保留独立全宽11预设，手动载入surveillance和reputation两个值，不改通缉。M34固定监视1、声望5，其余阶段数值仍为可调整方案。\r
\r
国民警卫队及联邦军事干预仍按剧情、政治决定与机构权限出现，不能由普通街头行动连续刷星触发R5。\r
\r
### 10. 政治监视：为什么守法也可能被调查\r
\r
Simone与PLP共用一项监视等级，不另设个人和政党对象。等级综合主角已知的关注迹象；各机构仍有各自调查目标、投入与信息。FBI主要关注政治组织及跨区域影响，NCPD、州警、县警和检方有各自职责、辖区及政治关系，不能把共用状态理解为所有机构共享全知情报，也不为日常追捕建立长期犯罪档案。\r
\r
监视主要分两列呈现反应：政府和商业侧重公共合作、雇佣、交易与资金接触的谨慎、核对或暂停；FBI和警方侧重观察问询、调查投入、施压、渗透疑点和集中行动。各机构与企业不是全面同谋。人民声望不随监视自动扣分；高人民支持可能引来监视，但不会让执法更友好，也不自动降低监视。\r
\r
按2026-12-10最新规则，玩家可见监视采用1—5五档，最低及默认均为1级：1观察与问询（Observation），2持续调查（Investigation），3干扰与施压（Disruption），4渗透风险（Infiltration Risk），5系统性压制（Neutralization）。不设0级按钮，重复点击当前级别保持原值。这是本作虚构的玩法分级，不是FBI官方制度。它们表达主角已获得的迹象及风险判断，不保证等于敌方真实状态；基础1级不等于掌握完整调查证据，4级不表示已经确认某名线人，界面必须保留未知信息。\r
\r
监视可能因共同体独立运转、联盟扩大、全国声援和秘密资料曝光而增加。4—5星的高强度追捕也会推高政治监视；追捕结束不自动清空已经形成的政治关注。它不是普通犯罪记录，成功的公共建设也不能被直接标成犯罪。\r
\r
玩家可通过核实资料、公开滥权、独立报道和合法问责影响政治干预条件。只有这些工作确实促成司法或舆论约束、使相关机构收缩具体行动时，监视才可能下降。职责分工、替代供给和声援网络可以提高组织韧性，但提高承压能力本身不等于监视下降。\r
\r
#### 监视如何提高、什么条件使它降低\r
\r
| 方向 | 具体原因 → 变化 | 来源 |\r
|---|---|---|\r
| 提高 | 4—5星重大现场事件或公开冲突使机构增加关注，可能形成更持续的政治调查 | 玩家行动 |\r
| 提高 | 人民支持、政治动员和自治扩张被部分执政者判断为统治威胁，可能增加监视 | 政治判断 |\r
| 提高 | 敏感政治调查或重大档案公开触及具体权力关系，相关剧情可能表现调查与施压增多 | 剧情节点 |\r
| 提高 | 机构因政治任务、目标或资源调整主动扩大调查，即使主角没有新犯罪也可能增加监视 | 政治判断 |\r
| 降低 | 揭露滥权、独立报道和法律声援促成实际司法／舆论约束，使相关行动收缩，监视才可能下降 | 玩家行动 |\r
| 降低 | 阶段政治降温、调查重点转移或资源投入减少，使机构实际收缩行动，可随剧情缓和 | 政治判断 |\r
| 降低 | M34轰炸后按固定节点回到监视1级、人民声望5级，不代表所有灾难都清除关注 | 剧情节点 |\r
\r
监视随机构投入、实际约束与阶段事件改变，不按固定天数结算。玩家可以推动问责，不能按按钮清空国家调查；隐藏、停止犯罪或短期等待不会自动清监视。高人民声望不必然提高监视，低声望也不保证无人调查。不得为了降低监视去破坏人民服务或用宣传掩盖伤害，M34固定1／5保持。\r
\r
O'Connor的真实身份不通过监视颜色、头像标志或某个可反复刷的数值提前暴露。早期玩家可以注意到可疑事件，M56才获得明确证据。保护资料可以改变具体损失，不能改写固定揭露时点。\r
\r
### 11. 剧情司法程序：任务中的法庭与政治追诉\r
\r
M20、M41、M50及法律尾声中的拘押、指控、法庭和自由处境保留，按任务明确的背景与顺序展开。它们不是普通通缉自动生成的后续案件，与可玩星级无关联，也不进入常驻资源或日常犯罪档案。\r
\r
指控、嫌疑、实际行为、公开认知和法院结果仍需分开叙述。政治追诉不必都有真实犯罪，组织内部真实伤害也不能因政治迫害存在而被抹去。律师、证人、档案、公开关注与具体政治协商，只在对应剧情中改变程序条件；金钱支付法律工作和生活支持，不直接兑换无罪、特赦或撤案。\r
\r
Bellandi关系可以在具体剧情中提供联络或支持某项政治和解，不提供普遍司法豁免。公开Black Winter材料也不自动洗清组织真实伤害。以上均为既定叙事中的责任与选择，不能反向解释为日常追捕会留下案卷。\r
\r
普通行动失败可产生重试、受伤、损失或关卡明确安排的被捕事件，具体方式依关卡确定。Simone所有正式尾声存活，不等于战斗中不会出现游戏失败，也不允许随机永久死亡成为正式结局。\r
\r
### 12. 证据与公共影响\r
\r
证据只按明确调查线与任务事项归档：医学项目、政治监控与执法滥用、党内伤害以及剧情司法程序。普通可玩通缉不生成犯罪记录，也不自动向这些调查线追加材料。每份材料记录内容是否经过核验、来源是否可靠、能支持什么命题，以及当事人同意怎样使用。内部记录真实性与玩家已知程度分开。\r
\r
多份互相独立的材料可以增强某个结论，但不把各种不相关材料加成一个总证据分。医学项目长期存在，不能仅凭一份FBI文件就认定其最初由Black Winter组织。\r
\r
新闻报道需要资料、可信传播者、采访和时间。一次发表可以扩大外部支持、引发追责，也可能促使相关机构改变策略；既不保证所有居民相信，也不保证案件立刻结束。\r
\r
全国影响力主要通过明确声援、募款、报道和组织联系体现。外部捐助有时间与用途限制，不提供没有来源的无限资金。\r
\r
患者隐私和选择权始终保留。不给患者名单用于党务宣传，可能少一个短期宣传机会，却维护长期合作；不得把拒绝交出隐私简单判为调查失败。\r
\r
### 13. 这些系统如何互相推动\r
\r
**建设循环：** 玩家赚取收入并从个人资金转入组织，用组织资金和合作获得空间、人手及供应；项目持续服务；居民形成可靠的生活经验；更多人愿意合作、监督和参与；可持续收入与供给逐步形成，其中玩家取得的金钱仍先入个人资金。支出、维护、时间和真实需求约束增长。\r
\r
**犯罪依赖循环：** 紧急资金不足促使组织寻求地下收入；相关势力获得更多话语权；居民受损、合作减少或高强度追捕推高政治关注；合法供给更难维持；组织更依赖同一收入。玩家可以通过减少固定负担、修复合作、培养正当收入等方式逐步改变，不能一次捐款全部归零。\r
\r
**政治压力循环：** 自主能力和广泛联盟扩大组织影响；不同机构提高关注；调查、冻结、限制与紧急措施使运作承压；公开规则、外部声援和替代网络决定承受能力。受到压制不自动证明玩家做错了，也不能自动转化为群众支持。\r
\r
三个循环会同时存在：在地下经济扩张期间，组织现金和街头力量可能上升，公共支持却下降；第二共同体合法经营和犯罪依赖改善，FBI政治关注却可能升高。\r
\r
### 14. 时间与结算\r
\r
即时层处理驾驶、行动、交涉和现场响应。管理层在明确的筹备阶段或行动周期结算人员安排、收入、维护、承诺和已提示的风险。阅读档案、暂停游戏和离线不扣经营资源。\r
\r
故事跨越多年，蒙太奇跳年不等于暗中向玩家收取几年未经管理的房租和工资。每次时间推进先说明哪些项目得到延续、哪些关系发生变化，再交付新的可玩时期。\r
\r
管理界面给出下期已知收支、人员冲突、欠缺物资和到期承诺。有限不确定事件可以存在，但严重后果应有迹象和可回应的途径。玩家不能无限睡觉刷收入；暂停也不能成为减少政治调查的工具。\r
\r
### 15. 四个实际任务例子\r
\r
| 场景 | 眼前选择 | 即时结果 | 延后结果 |\r
|---|---|---|---|\r
| M11互助住所 | 把个人资金转入筹备中的组织资金／公共活动预算，同时让居民参与制定规则 | 个人资金减少，筹备预算增加并用于住房项目 | 人际信任和居民能力上升；Simone不能随意收回公共决定权 |\r
| M22市政合作 | 通过Clarence接受一项有明确用途的支持 | 供餐、住房或培训能够更快展开 | 形成审计和合作义务；保留或失去多少自主取决于合同及实践 |\r
| M43血钱 | 支持压榨居民的地下扩张 | 可用现金或强制能力暂时上升 | 受害者投诉、关系恶化、即时追捕与合作流失；不因给食堂捐款自动恢复 |\r
| M55人体档案 | 支持Vivian核验和由患者自主决定公开 | 花费时间及工作资源 | 证据可信度与公共影响改变；既不归Simone所有，也不自动消除其他指控 |\r
\r
再以一个早餐点说明瓶颈：有预算和房子，却缺稳定食材与轮值人员，项目仍不可靠。玩家可以缩小承诺、寻找合作供应或重新安排人手；借一次地下收入解决当期支出，只解决现金问题，不能当成可持续生产能力。\r
\r
### 16. Blackwood灾难与前期投入的价值\r
\r
M34的毁坏是固定主线。物质设施会受损，提前认识的医护、工人、居民代表、合作供应和保存的技能不全部清零。\r
\r
前期投入分别影响救援中的可联系人员、受灾后能够提供帮助的街区、临时安置及重建速度；具体可救对象和损失清单以后在关卡中设计，不凭本稿补定新的死亡名单。\r
\r
重建阶段保留所有权争论。快速资本方案可以真实提供住处，同时附带产权条件；缓慢自主重建不能要求居民无限期牺牲居住需求。系统应让这成为具体家庭与制度的选择，而不是一眼可见的道德加减分。\r
\r
### 17. 五条终章路线的连接\r
\r
沿用现有五条路线及所有路线最终汇入M64的事实。本稿只把条件连回机制，不设置数值门槛、权重或自动计算公式。\r
\r
| 路线 | 需要观察的积累 | 核心差别 |\r
|---|---|---|\r
| R1大清洗 | 群众与可运行网络薄弱，组织在压力下难以动员 | 革命高点留在地方组织阶段；不能简单等同余额为零 |\r
| R2破碎的彩虹 | 能形成全城动员，联盟对长期目标及风险承诺不足 | 有广泛社会力量，但难维持统一政治行动 |\r
| R3最后的公社 | 多社区实际供给与自治规则成熟，倾向维护共同体 | 保护合作经济及自治，而非自动接管市政府 |\r
| R4人民政府 | 广泛支持、合作议程、行政能力及可行制度通路 | 需要真实的选举或治理授权，不能在M63凭现金现场买下市政厅 |\r
| R5共和国之殇 | 城市治理危机、公共治理能力、相应政治承诺与双重权力条件同时成立 | 规模最大，不由高通缉或高监视单独解锁，也不保证留下最多制度成果 |\r
\r
先根据已有条件形成可行议程，再由关键政治会议、各组织授权和玩家参与的选择分流，不让一个隐藏总分自动挑选“最高级结局”。某条路线的具体触发程序及锁定时点仍待确认。\r
\r
政治监视及任务明确安排的司法情节影响政治干预的表现，政府政策、危机背景和机构决定同样重要。普通追捕不产生长期案件；不得把高星或高监视写成联邦军事授权与终章的自动触发公式。\r
\r
### 18. 尾声按不同维度结算\r
\r
法律处境仅根据剧情明确建立的司法程序及后续事件表现，与日常可玩通缉的升降无关：逃亡、服刑及释放、特赦、指控未成立或其他自由状态。同一案件在同一时点不能同时处于互相矛盾的结论。某人先入狱再被特赦可以按叙事顺序发生，不等于所有法律尾声都必然轮流播放。\r
\r
E06权力掮客是可与部分法律结局组合的社会身份；E07强调独立开始生活。具体身份搭配依任务设计，不默认所有人必经掮客道路。\r
\r
社区遗产按项目分别结算：仍有谁工作、谁拥有资产、哪些合作继续，哪些被停办或接管。个人资产归属与受限制状态分别处理，不把全城公共资产作为Simone的个人通关奖励。\r
\r
E01始终在M64后完成Robert的离城告别；E08回到革命之后的城市，表现多种制度及人物遗产。统一PLP覆灭不能等于玩家此前一切努力全部无效。\r
\r
### 19. 界面表达\r
\r
常驻界面突出个人资金、组织资金、当前行动状态、现场通缉、一项共用监视和一个统一声望。不提供地区、群体或对象筛选。监视后果展示政府商业与FBI警方两方反应，声望后果展示四方反应，都不新增群体等级。司法程序只在对应任务出现，不作为常驻资源或犯罪记录提示。\r
\r
行动资源页用绿色识别监视、蓝色识别四类声望，以图标点亮和局部强调区分，保持炭黑卡片及无选中框。预设区直接置于两张主卡下方，占用完整内容宽度，不嵌入某一张卡。\r
\r
地图展示各街区服务需求、项目瓶颈与正在发生的事件，不再另建地区声望等级。组织预算页展示社区项目及活动的支出用途和限制，不另设第三类资金；关系页展示具体承诺及态度；组织会议展示可提出的议程及各团体理由。\r
\r
决策反馈先告诉玩家发生了什么：医生拒绝不当资料用途、商户停止供货、居民会议否决方案、工会履行运输承诺。数值变化用于辅助解释，不替代人物语言和社会结果。\r
\r
### 20. 原型验证与仍待确定\r
\r
第一个可玩原型建议覆盖一个街区、一个互助住所、一个早餐点、一家经营场所，以及居民、工人、政治中间人和执法机构的有限联系。玩家经历一次筹资、一次供给中断、一次现场执法和一次公共会议，验证钱、信任、运行能力与压力是否真正分开。\r
\r
应检查：是否只有个人与组织两类资金、收入是否先入个人、剧情筹款未完成是否停在相应节点、自愿转入与两类支出是否清楚；资金、人手与物资瓶颈是否保留；人民声望是否只存一个数值、主要影响社区自愿参与；其他三类是否只改变评价而不自动提供便利；每级监视风险是否解释可能性而不修改读数；高人民声望与高监视能否并存；私人关系和11预设是否保留；M34是否固定1／5且不取消物损；追捕结束是否只归零通缉且不留犯罪记录。\r
\r
价格、维护周期、类别权重、人员上限、重复收益、Wanted各级持续时间、低星声望影响量、高星监视影响量、监视事件频率、路线具体阈值及最终授权程序都尚未定稿。验证上述因果后再设参数，不先用任意公式制造看似精确的平衡。\r
\r
例外是已确认的M34节点快照：监视1级、统一声望5级。其他剧情阶段预设只提供可审阅的初始数值，不将其冒称为此前定稿。\r
\r
本方案的目标是让玩家持续面对一个连贯的问题：如何把自己能够取得的资源，变成别人愿意共同维护、也能在个人和组织危机之后继续存在的生活条件。\r
\r
### 2026-12-10：等级按钮与基础等级修订\r
\r
本项覆盖此前监视、声望采用0—5级以及提供0级按钮的展示方案。通缉仍保留0星状态与自由行动说明，但只显示1—5星按钮，再点当前星级即归零；监视、声望有效范围为1—5级，默认和新声望分组均从1级开始，重复点击当前值不取消。下方分级列表同样不显示0级按钮。\r
\r
选中效果只点亮相应图标，不增加选中外框或底色；键盘焦点仍保留清晰、可访问的提示。三项互不覆盖、两个模块、无犯罪记录、影响方向与既有剧情保持不变。\r
\r
### 2026-12-10：主角与政党共用监视和声望\r
\r
用户最新要求覆盖此前按个人／PLP对象分别记录的方案。监视与声望均由Simone和政党共用，声望只保留地区和群体维度，不提供对象切换。具体人物的私人信任、利益、承诺和剧情仍保留在人际关系中，不作为另一条个人声望。共用监视不改变各机构的职责与信息边界。\r
\r
两项最低及默认1级、新地区／群体声望从1级开始、重复点击保持、选中只点亮图标和通缉复点归零继续沿用。切换通缉不自动改动监视或声望，普通追捕不留犯罪记录；固定任务、尾声与历史区分均不改变。\r
\r
### 2026-12-10：四类声望同时展示，监视说明两方反应\r
\r
用户最新要求覆盖地区／群体声望方案。固定四类为社区内、联盟内和教育业、政府和商业、FBI和警方，全部同时显示，各有五级具体后果，由主角和政党共用。取消地区、群体与对象筛选；私人关系保留。监视仍只有一项共享等级，主要说明政府商业与FBI警方两方反应，不自动扣除声望，高执法声望也不自动降低监视。四类自主权、最低默认1级、通缉复点归零、无犯罪记录与无选中框保持；历史记录不改写。\r
\r
### 2026-12-10：绿蓝配色、全宽预设与剧情阶段快照\r
\r
用户要求监视使用绿色、声望使用蓝色，预设直接置于两张主卡之后并占满宽度。原四组阅读示例保留，新增七个剧情阶段预设；所有按钮均为手动载入，不改wanted。\r
\r
| 节点 | 监视 | 社区内 | 联盟内和教育业 | 政府和商业 | FBI和警方 | 状态 |\r
|---|---:|---:|---:|---:|---:|---|\r
| M12成立 | 1 | 2 | 2 | 1 | 1 | 本轮新增阶段方案，可调整 |\r
| M20 Trey入狱 | 3 | 3 | 3 | 2 | 1 | 本轮新增阶段方案，可调整 |\r
| M34轰炸之后 | 1 | 5 | 5 | 5 | 5 | 用户已确认节点 |\r
| M38 Franklin遇害之后 | 4 | 4 | 3 | 2 | 2 | 本轮新增阶段方案，可调整 |\r
| M47 Trey获释归来 | 3 | 3 | 3 | 2 | 2 | 本轮新增阶段方案，可调整 |\r
| M59 Trey死亡之后 | 4 | 4 | 4 | 2 | 2 | 本轮新增阶段方案，可调整 |\r
| M64统一组织覆灭 | 3 | 3 | 2 | 2 | 2 | 本轮新增阶段方案，可依终章调整 |\r
\r
M34的满声望不取消轰炸灾难、物质损失或机构职责边界。M47不代表重建已经完成；M59仍是领导过渡，Robert到M61重新接管；M38、M59与M64固定事件、Simone存活及Robert在E01离城保持。除M34明确节点外，表中数值不是旧定稿或新的结局条件。历史聊天和早期方案保留，本项覆盖本轮展示与节点状态。\r
\r
### 2026-12-10：恢复单一声望，群体差异只放在后果中\r
\r
用户最新纠正覆盖此前四类独立声望方案。主角与政党共用一个reputation值，社区内、联盟内和教育业、政府和商业、FBI和警方仅在同级后果中展示不同反应，不再独立选级、存值或筛选。监视仍为一个共享等级，绿色监视与蓝色声望恢复两张主卡，下方全宽11预设保留。\r
\r
| 剧情阶段 | 监视 | 统一声望 | 状态 |\r
|---|---:|---:|---|\r
| M12成立 | 1 | 2 | 可调整阶段方案 |\r
| M20 Trey入狱 | 3 | 3 | 可调整阶段方案 |\r
| M34轰炸之后 | 1 | 5 | 已确认节点 |\r
| M38 Franklin遇害之后 | 4 | 4 | 可调整阶段方案 |\r
| M47 Trey获释归来 | 3 | 3 | 可调整阶段方案 |\r
| M59 Trey死亡之后 | 4 | 4 | 可调整阶段方案 |\r
| M64统一组织覆灭 | 3 | 3 | 可调整阶段方案 |\r
\r
M34只确认一个声望峰值，不再表示四项各5。其他快照先沿用旧社区列作为统一值，仍可调整。FBI和警方的高声望后果仅为有限专业认可，不是共同维护革命、结盟、免罪或自动降低监视。最低默认1级、无0级按钮、无选中框、通缉复点归零及不联动保持。私人关系、固定悲剧、物损与人物结局不改，旧记录作为历史保留。\r
\r
### 2026-12-10：声望主要服务于人民支持，可能引发政治监视\r
\r
用户最新纠正覆盖此前整体公信及其他势力合作便利的解释。唯一reputation明确为COMMUNITY REPUTATION，表示人民对主角与政党的信任、支持和参与，五级直接后果聚焦轮值、议事、互助与社区韧性。其他三类势力只改变对群众基础的评价，不由声望自动获得学校场地、会谈、供应、雇佣或执法便利；实质帮助另靠关系、承诺与剧情。\r
\r
高人民声望可能使部分执政者感到统治受到威胁，从而提高政治监视；不是犯罪惩罚、固定加级或必然结果。每级新增monitoringImpact，网页控件仍独立。monitoringResponses与11预设数值、身份元数据保持，M34的监视1／人民声望5不被一般风险覆盖。旧规则与原始聊天保留为历史，本项为最新机制解释。\r
\r
### 2026-12-10：人民声望与监视的升降说明\r
\r
本轮按用户要求补全可读的升降原因，区分玩家行动、政治判断和剧情节点。声望提高依赖持续服务、守约、回应诉求、救援与长期补救；下降来自真实伤害、资源滥用、失约后拒不补救及党内伤害失责。单纯被监视或受压不自动扣声望。\r
\r
监视下降不再仅描述如何承受压力，必须说明公开问责形成实际约束、政治与机构调整导致行动收缩，或M34明确回1。新增说明不构成正式加减分、计时或按钮清档；不能以破坏服务或掩盖伤害降低监视。两项最低1级、M34固定1／5、全部11预设及网页独立手选保持，历史记录不改写。\r
\r
\r
### 2026-12-10：下方详情只显示声望与监视的综合后果\r
\r
用户要求截图所指下方详情区不再改变等级，仅综合两项显示后果。本项覆盖此前逐级按钮与监视／声望详情切换。保留上方两张卡片的独立1—5级选择、默认展开的升降说明及全宽11预设；下方沿用core-level-detail锚点，只读展示当前两项、组合处境和四方反应，不另存或回写等级。\r
\r
社区内与联盟内和教育业展示同一声望下的支持或评价，政府商业与FBI警方同时展示声望评价和当前监视反应。高声望与高监视可以并存，不能相互抵扣。处境标题按现有“获得支持”和“干扰与施压”描述组织阅读，不构成新结算阈值、胜负判定或自动改级公式。升降指南不在此重复；M34固定监视1／声望5、通缉独立、私人关系及全部固定剧情保持。\r
\r
\r
### 2026-12-10：一致的选择卡与独立说明章节\r
\r
行动资源页将选择、变化解释与后果分开阅读：监视和声望两卡使用相同的简短选择布局；全宽预设之后的独立文字章节解释两项如何提高或降低；综合后果统一说明人民支持与政治监视关系以及四方反应。移动说明不删除升降条件、不增加状态或自动结算，两项独立、M34固定1／5及其他剧情约束保持。\r
\r
\r
### 2026-12-10：八阶段预设替换旧七阶段\r
\r
行动资源页的剧情比较依次为黑豹党成立、Trey入狱前、Trey入狱后、Blackwood轰炸前、Blackwood轰炸后、Trey获释后、结局前、结局后；保留四个自由组合，共12个预设。M12的1／2、M20的3／3、M47的3／3、M64的3／3沿用可调整方案，M34的监视1／声望5仍为固定快照。新增M19入狱前2／4、M33轰炸前4／4、M62结束进入M63前4／4均为可调整阅读方案，不补定正式触发公式或路线。\r
\r
八阶段按4×2或2×4显示，四个自由组合按4×1或2×2显示；移除按钮下重复节点详情框。原有说明与lesson保留在数据及下载文档，按钮选择仍只载入监视与声望、不改通缉。M38和M59不再单列预设，但所有固定事件、人物去向及只读综合后果保持。\r
\r
\r
### 2026-12-10：合并过时压力观察台，保留等级收束句\r
\r
用户确认行动资源页旧“压力分层观察台”已经过时。移除独立的通缉滑杆、监视下拉和三项旧压力情境，不再保留第二套通缉／监视状态。resource-gameplay.json中的wantedLevels、watchLevels和pressurePresets仅属于这套废弃展示，予以删除；现行“政治压力”资源循环及其他资源、社区玩法与原始聊天保持。\r
\r
仍适用的内容并入前面的通缉等级说明：归零只结束眼前追捕，不生成犯罪记录，也不回滚已有监视和社区评价；守法公共活动也可能引起政治关注；监视1级不保证无人调查，读数是玩家掌握的迹象，各机构保有职责与信息边界；五星仍是警务响应，国民警卫队、联邦军事干预与R5需要各自剧情及授权条件。新wantedNotes整理这些阅读边界，不增加资源、正式阈值或自动结算。1—3星声望极轻微负面影响、4—5星推动监视、网页控件独立与M34固定1／5继续沿用。\r
\r
旧标题“追捕结束，星级清零。政治关注另有节奏。”保留为“三种力量”等级部分末尾的视觉收束句，由levelCoda维护；不再作为第二套观察台的入口。旧版历史记录保留，本项为当前页面与下载文档的最新归并规则。\r
\r
\r
### 2026-12-10：双资金流转与剧情筹款\r
\r
用户将金钱系统确定为个人资金与组织资金两类，独立Part紧接“三种力量”等级资源之后。本项覆盖旧个人／组织／公共项目三账户及收入直接按来源分流的方案。所有赚取到的钱先进入个人资金；个人资金可以用于消费，也可以由玩家选择金额转入组织资金。组织资金用于社区建设和活动组织，不作为个人消费余额。\r
\r
特定剧情会明确要求给组织筹集资金；未完成该节点筹款条件就无法继续推进，个人余额充足本身不算完成组织筹款。除此之外，玩家自由选择额外转入的金额，不新增自动抽成、利息或组织资金反向提现机制。具体任务要求、金额与检查方式由相应关卡明确，本项不补定门槛，不给现有任务强行绑定示例金额，也不因付款自动改变声望或终章。\r
\r
社区项目的预算、用途记录与账目归入组织支出，不构成第三个钱包；资产权属、用途条件、居民授权和专业自主继续保留。M11等建党前的个人投入可经过筹备中的组织资金／公共活动预算，不把M12建党提前。两类资金是游戏资金界面与流转规则，不能据此把全城公共资产归为Simone或PLP所有。\r
\r
### 2026-12-10：有限资金的建设沙盘与可见场所升级\r
\r
用户要求资金篇章提供更完整的交互：给玩家一笔资金，自主决定个人消费、转入组织和社区项目的分配，让项目画面随实际投入变化。新的建设沙盘覆盖此前只演示收入与转账的网页示例，但不改变正式游戏的收入先入个人资金、组织筹款和两类资金用途规则。\r
\r
网页沙盘从个人资金6000、组织资金0开始，不提供无限赚取按钮；玩家选择转入组织的金额，也可以用个人资金支付一笔300的生活与交通示例支出。建设只能扣除组织资金。三个项目独立保存累计投入，切换项目保留各自进度；部分投入会计入支出，到达累计阈值时改变对应场所的画面和阶段说明。余额不足、非法金额或超出项目示例上限时不扣款，已完成的项目不继续消耗资金。\r
\r
| 沙盘项目 | 初始场所 | 第一阶段累计投入 | 第二阶段累计投入 |\r
|---|---|---:|---:|\r
| 医疗站 | 破败房屋 | 1800：社区诊所 | 4200：社区医疗中心 |\r
| 早餐厨房 | 闲置厨房 | 900：早餐供餐点 | 2200：社区厨房 |\r
| 互助住房 | 闲置房间 | 1200：临时互助住所 | 2800：稳定互助住房 |\r
\r
这些数字只服务于网页分配体验，不是1960—1970年代实际物价、正式游戏平衡值或任何已定稿任务的门槛。6000有限预算不足以同时完成全部项目，玩家可以比较集中建设与多点投入的取舍；重置只重新开始这个网页示例。两项余额、全部项目累计投入与个人已消费之和保持为起始总额，后两者是支出记录，不是可以再次使用的第三个钱包。\r
\r
阶段画面展示房屋修缮、设施扩充与使用空间的变化，不把出资写成自动获得合格医护、持续药品、服务授权或居民同意。正式社区项目仍需落实人手、供应、治理与运营条件。沙盘不推进任何真实剧情任务，不改声望、监视或既定悲剧；剧情筹款仍按任务明确的要求另行检查，不由建设投入或示例目标替代。\r
\r
### 2026-12-15：更充裕的资金沙盘与页面精简\r
\r
建设沙盘的当前起始预算提高为个人15000、组织0，医疗、厨房、住房三个项目的累计阶段金额与个人生活消费300保持。预算足够完整体验全部项目，玩家也可以保留个人资金；两类余额、支出守恒、主动转入与组织建设扣款不变。旧6000预算与不足以完成全部项目的说明为历史版本，不再描述当前沙盘。\r
\r
按用户要求，F1删除“你得到的力量，总有它的边界。”资源选择与详细档案整段，并删除头部对应入口；本页下载同步删除“其他行动资源与系统联系”。独立等级、金钱、资源循环、时间结算与F2继续保留；原始讨论资料及资源设定数据保留备查。

<!-- GAMEPLAY_FOUNDATIONS_END -->

<!-- NARRATIVE_EXPANSION_START -->

<a id="expanded-narrative"></a>

## 14. 逐任务完整剧情扩写

> 依据V5.0固定设定扩写，参考用户提供V1.0的连续场景、人物互动与城市变化方式。新增场景与对白为本次扩写草案，并非声称恢复了旧版原文。旧版1971年终章、Elijah与Marcus X旧名、主角可死亡等内容不覆盖V5.0。

## 序章 · 校门之前

### M01 — The Schoolhouse Door / 校门之前

![州立大学校门前的入学队伍](public/chapters/prologue/schoolhouse-door.webp)

1963年的清晨，Simone开车陪Vivian离开West End。妹妹反复检查录取信，姐姐则把车停在她认为方便接应的位置。她们经过仍未拆除的隔离标识，原本准备好的庆祝话题渐渐沉默。

州立大学门前被记者、抗议者和执法人员堵住。州长Whitmore站在入口处，把阻止黑人入学宣称为维护州权。Simone找到熟悉的地方警察，对方在街头接受过她的人情，此刻却让她退到警戒线之外。她第一次发现，自己的关系只在某些街道上有效。

登记表最下方留着一格，要填本地紧急联系人。Vivian把纸垫在车盖上，写下姐姐常去的修理厂电话。Simone凑过来，把末尾抄反的两个数字调了个个儿，又把笔塞回她手里。

Vivian坚持亲自携带文件走向登记处，不愿由姐姐替她争辩。人群里的辱骂使Simone想用惯常的方式带走妹妹，但Vivian拒绝离开。两人第一次围绕“保护”发生正面冲突：姐姐要她安全，妹妹要自己有权决定到哪里生活。

Hargrove率州武装维持现场秩序，他对平权要求的敌意通过言语与执行态度显露。随后来自Kessler政府的联邦介入改变了局势，州武装必须服从新的合法命令。Whitmore退让，却借镜头向支持者宣告政治立场没有改变。

Vivian终于走进校园。Simone陪她把行李搬到宿舍，发现妹妹连床铺的位置都已经想好。返程时，她仍能回到熟悉的街头身份，却不能忘记校门外那种无能为力。联邦权力这次打开了一扇门，它今后还会以不同面目进入她们的生活。

> **Vivian：** 你可以陪我来，但这一步得让我自己走。
>
> **Simone：** 我原来以为，只要认识对的人，就没有进不去的门。

**收束：** Vivian正式入学；Whitmore、Hargrove与联邦政府的制度冲突建立。姐妹关系以彼此关心和自主权之间的张力开启。

### M02 — A Nation in Mourning / 举国哀悼

![一家人围在桌前听收音机里的消息](public/chapters/prologue/silent-broadcast.webp)

几个月后，Carter一家原本在为Vivian的第一次假期团聚做准备。Simone到街角商店买东西，听见收音机突然中断音乐：总统Kessler遭到枪击。店主调大音量，顾客停止争论，消息却在不同电台间互相矛盾。

确认总统死亡的广播传来时，Vivian正从大学返家。她带回的教科书与报纸堆在餐桌上，几个月前校门外的照片也在其中。她担心，帮助自己入学的政治承诺会随这名总统一起消失。

播音员请听众稍候。趁着这几秒钟的空白，厨房里传来一声脆响，炉上的牛奶溢出来，浇熄了火。Simone拧紧煤气，把锅端到水槽里。等她回来，妹妹已拿起电话，想拨回学校，长途台却一直占线。

Simone并不像妹妹那样相信一位总统能够改变生活。她走访夜总会与街区，看到有人真心悲痛，有人担忧治安收紧，也有人指出民权问题早在Kessler之前就存在。相同消息在不同阶层那里意味着不同的未来。

电视里，副总统Jefferson接任。讲话承诺延续国家秩序与改革，画面外的城市却已经开始用“安全”解释新的盘查。Simone陪Vivian回校，发现门依然开着，但校门旁的执法人员比前几天更多。

夜里两人再次听广播，没有得出统一答案。Vivian决定继续读书，Simone则把妹妹交给自己的备用住址和联系人记在纸上。国家危机没有立即成为她的政治觉醒，却让她意识到，家庭的命运会被远处发生的事情改变。

> **Vivian：** 如果一个人的死亡就能让承诺消失，那我们究竟拿到了什么？
>
> **Simone：** 至少明天你还要去上课。我们先把明天守住。

**收束：** Jefferson继任。民权改革与国家安全的不同面向进入日常叙事，不将总统遇刺强行归因于Black Winter。

## 第一幕 · 街头岁月

### M03 — Street Kings / 街头之王

![夜色中的西区街口](public/chapters/act-1/west-end-night.webp)

1965年，Simone在West End已有一间固定办公室，实际上只是夜总会后面摆着桌子的储藏室。她负责处理欠款、地盘与俱乐部之间的争执，也替失去收入的朋友寻找工作。街头秩序建立在私人忠诚上，没有谁能确定它会持续多久。

一场围绕小型娱乐场所收入的冲突打破平衡。年轻的O'Connor被卷在两伙人之间，嘴上夸大自己的本领，却知道周围每条小路和每个收留人的后门。Simone起初只把他当临时向导，两人在奔走、交涉和一次失控的冲突后被迫共同收场。

酒吧老板把昨晚的流水摊在吧台上，门票恰好少了一叠。O'Connor弯下腰，在收银机底下摸到一沓作废的票根。那些票背面都盖着同一个章，持票进来的人包下了楼上整层房间。

他们发现，争执背后既有帮派利益，也有房东准备提高租金的压力。Simone平息眼前纠纷，却不能让那些人都重新获得稳定收入。O'Connor提醒她，街上不是人人都有资格选择一份“体面工作”，他的玩笑因此显出另一层疲惫。

任务后半段放慢节奏。两人修理受损的车、给受伤朋友送去药物，并在Velvet District吃了一顿廉价晚餐。O'Connor第一次看到Simone熟悉的性少数互助网络；Simone也看到他会把挣到的钱分给比自己更困难的人。

处理娱乐场所附近的伤人报案时，西区巡警Ellis要求Simone让受害者自己决定是否报案。她嫌警察总在事情结束后出现，他则质疑私人保护附带的忠诚要求。Donnelly随后把她叫到分局，以维持街区稳定为名，确认彼此能够约束的生意与关系。

一次到县辖地区的往返让Simone发现，市内的人情到了县界便不再可靠。县警长Kincaid把她视为城市地下生意向外扩张的代表；这段冲突建立另一套地方警务关系，不决定县名或具体县界。

结尾，他们在街区屋顶看见远处金融中心的灯光。Simone说自己迟早要得到一处真正属于自己的地方，O'Connor答应帮她看门。这句当时轻松的承诺，会在他成为组织安全主管后反复回响。

> **O'Connor：** 你总能把事摆平，为什么每个月还是同一批人在挨饿？
>
> **Simone：** 因为摆平一件事，和让它以后不再发生，是两回事。

**收束：** O'Connor成为长期伙伴。信任来自共同承担后果，而不是立即获得政治或线人身份的解释。

### M04 — The Family Business / 家族生意

![Clarence在办公室接待Simone](public/chapters/act-1/clarence-office.webp)

West End的纠纷解决后，Simone被一名商户带到Clarence的社区服务处。她看见青年等待岗位介绍、母亲追问学校安排，柜台后的人把每件诉求记到不同的卡片上。Clarence认识街区的人，也知道哪些问题需要向Little Italy那边打电话。

他请Simone处理一桩仓库运输纠纷：商户的货被扣住，装卸工抱怨欠薪，街头中间人又在要求额外费用。Clarence没有给她一张能解决所有事情的名片，只分别安排仓库、商户与工人的联系人，并说明有人愿意为守约的人继续提供工作。

Simone沿着几张单据追查，发现商业合同、工资和街头势力互相牵扯。Clarence借助与Bellandi的政治合作及商业联系促成谈判，希望货物恢复流转、居民拿到应得的工资，也希望大家记住是哪间服务处接了这件事。她第一次看到，提供帮助与积累政治支持可以发生在同一张桌子上。

一张提货单上，同一辆卡车在夜里进了两次仓。第二趟的签收栏只画了个圈。等在门外的司机认得这记号，说每逢工头先走，留下来收尾的人就只能这么记一笔。

仓库答应付清装卸工的工资。一个抱着纸袋的女人却把刚写好的和解书推回柜台。她叫Evelyn Brooks，袋里装着夜班女工领走的计件票。工头把分拣算作家属帮忙，工资册上一个女人的名字也没有。Simone认出其中两人，昨晚她来取货时，天都快亮了，她们还在干活。

装卸工的纠纷暂时解决，几家商户免于停业，但一户居民仍担心仓储扩建会迫使自己搬走。Simone把问题带回服务处，Clarence承诺继续跟进，没有把家族的商业利益解释成所有居民的共同利益。两人由此建立了可以合作、也需要不断核实承诺的关系。

临走时，Clarence把自己的电话号码写给她。Bellandi这个姓已经出现在合同、回电和旁人的称呼里，真正坐在她面前、安排工作并解释条件的人却一直是Clarence。门口，Evelyn还在等她。她需要一个亲眼见过夜班的人。

> **Clarence：** 他们认识我的脸，知道我的服务处在哪儿。电话不回，明天堵在门口的人也是来找我。
>
> **Simone：** 那我先记住你的号码。答应他们的事，也先问你。
>
> **Evelyn：** 他要我签字，说仓库的人都领到钱了。那我得先问一句，他管谁叫仓库的人？

**收束：** Clarence替装卸工争到了工资。夜班分拣工的计件票却还在Evelyn的纸袋里，和解书上没有她们的名字。

### M05 — The Night Shift / 夜班名单

![天亮时，洗衣房的折衣台上摊满了计件票](public/missions/m05.webp)

清晨六点，Evelyn把一袋计件票倒在洗衣房的折衣桌上。她已经跑了三个月。仓库答应补发工资，条件是交一张有真名、住址和户主签字的名单。好几位女工一听就把票收回了口袋。

Simone跟着她走完夜班工人的回家路。有人在站台上换鞋，赶去做第二份工。另一位女工和女伴租住在Velvet，房东一直以为她们是姐妹。她愿意当面作证，却不肯把住址留给工头。

Simone找来自己的提货单，按车次和她们逐一核对装箱数。女工们决定用工号结算，各自当面领钱。Clarence能约到仓库经理，谁坐上谈判桌则由她们自己选。Evelyn把粉笔递给最后一班下工的人。

有一车床单被算成了退货。洗衣工翻出票根，指给她看纸角上两个挨在一起的小孔。第一回打孔是收件，第二回是装车。Evelyn请司机回忆那晚去了哪家旅馆，随后把那一车的工钱加了回去。

开会时工头只朝Simone伸手。她把提货单放到两位代表面前，坐回旁听席。一个代表念出还差的工钱，另一个问，下星期一开工，谁来保证她们还能进门？

发薪日，女工们逐一领回欠薪。下个星期一，工头照旧锁上侧门。两位代表拿着刚签过的排班表走到正门，带着整班人打了卡。Evelyn留下纸袋，把一张写着Velvet咖啡馆地址的车票塞给Simone。

> **Simone：** 你跑了三个月，怎么没选你？
>
> **Evelyn：** 我星期一不用进那扇门。她们得进。
>
> **女工代表：** 钱请点两遍。地址那栏，给我划掉。

**收束：** 夜班工人领到欠薪，工友自己保管联系名单。此后，Velvet的常客知道该把求助电话打给谁。

### M06 — Federal Business / 联邦事务

![联邦办公室的录音机和档案柜](public/factions/fbi/interior.webp)

一次联邦调查打断了Simone与地方商户的交易。Hale和Mitchell带着正式证件出现，他们对账目、运输与地方犯罪团体的了解远超普通巡警。Hale第一次与Simone谈话时态度克制，甚至点出一个正在威胁她朋友的危险集团。

Simone暂时把他视为可以利用的外部力量。她提供有限信息，换取自己认为必要的空间，却拒绝把朋友的全部情况交出去。Hale并不急于逼迫她，反而说联邦调查与地方街头争斗是两种不同的事情。

O'Connor因为个人犯罪问题被捕。Simone奔走寻找律师和关系，Mitchell却只让她等消息。短暂失联之后，O'Connor获释，解释说指控出了差错，又用一贯的玩笑掩饰疲惫。

办手续的人把O'Connor的皮带、零钱和钥匙装进牛皮纸袋，隔着窗口推出来。Simone数了两遍，少了一把后门钥匙。对方把签收簿转向她，指着已经打好的勾，让她有意见明天再来。

两人在停车场重逢。Simone看见他对车灯和陌生来人异常警觉，却把它理解为拘留经历留下的反应。她没有理由立刻把一个曾帮助自己的人视为敌人，也不可能从一场普通的释放中推断完整阴谋。

任务最后，Hale翻阅New Carthage的社会组织与犯罪网络资料。镜头不给出O'Connor签署协议或接受金钱的确证，只留下Mitchell知道他行踪这一不显眼的事实。真相要到多年后才能重新排列。

> **Hale：** 我现在调查的是犯罪。至于政治，人们总喜欢自己先把两者混在一起。
>
> **O'Connor：** 我出来了。你总不能因为他们没关住我，再把我关一遍。

**收束：** 埋下线人招募伏笔，但保持玩家当时认知的有限性。Hale由犯罪调查进入政治调查的变化尚未完成。

### M07 — Sunday Dinner / 周日的晚餐

![周日晚餐桌上，Isaiah拿出旧医疗登记卡](public/missions/m07.webp)

一个周日，Vivian回到家中吃饭。Isaiah Walker比往常来得早，带着修车铺剩下的糕点，还夸耀自己最近又参加了免费的政府健康检查。Simone一边做饭，一边问他那辆旧车究竟准备修到哪一年。

饭后，Isaiah翻找地址时掉出一张医疗登记卡。Vivian注意到上面的项目编号与反复出现的检查记录，随口问起他是否接受过对应治疗。Isaiah并不觉得这是问题，他相信自己几十年来一直受到照顾。

卡片背后有一排铅笔写的车次。Isaiah倒着念，念到最后一班，笑说那天司机还等他买了份报纸。Vivian问起车把他送到哪栋楼，他想了半天，只记得进去和出来走的是两扇不同的门。

Simone起初嫌妹妹把家庭聚会变成课堂，Vivian也没有掌握足够证据，只把编号抄进笔记。她答应下次替Isaiah看看学校图书馆有没有解释。这条线以普通人的信任开端，而不是立即揭露一个已经被主角看穿的实验。

Leon带来参军的消息，打断了关于医学的谈话。他希望军队能带来工资、技能和离开街区的机会。饭桌上的长辈赞同稳定收入，年轻朋友则担心越南越来越频繁地出现在新闻里。

晚餐结束，Vivian把医疗卡还给Isaiah，Simone把剩下的食物装给Leon。三条未来的主线在同一间厨房里短暂相遇，此时他们仍然只是在谈下一次检查、入伍日期和谁来洗盘子。

> **Isaiah：** 他们每年都让我去，我想总不会有人白白照顾你这么久。
>
> **Vivian：** 我只是想知道，他们记录了什么，又为你做了什么。

**收束：** 医学与战争双线首次进入私人生活，不立刻触发公开指控或完整调查。

### M08 — A Ticket to Saigon / 前往西贡的车票

![Simone隔着车窗目送Leon登车](public/missions/m08.webp)

Leon准备入伍的那天，Simone陪他回到童年生活过的街区。他把不再使用的工具交给邻居，和拖欠房租的家人谈最后一遍开支，并把未来工资的一部分许给母亲。参军对他首先是一项经济决定。

两人在招募办公室等候时，电视播放Jefferson政府关于越南战争的讲话。大厅里的宣传画强调机会与荣誉，街外却有人散发反战传单。Leon听见争论，但他并不愿被当成没有头脑的受骗者。

Simone想为他安排一份街头工作，Leon拒绝了。他说不想再替别人讨债，也不想用姐姐般的老朋友替自己收拾残局。这使Simone第一次意识到，自己的保护也可能成为别人必须逃离的生活。

Leon把寄存柜的钥匙交给她，里面是他那箱套筒扳手。他特意嘱咐，最小的那只套筒卡在衬布底下，千万别给扔了。Simone答应给他留个工位，等他回来亲自把那东西抠出来。

开往训练地点的车站里，人群既有告别的家庭，也有急于出发的青年。Leon把一张模糊的西贡照片夹在行李中，表现得像即将开始一次冒险。他答应回来后和Simone合作开一家真正的修理厂。

车开走之后，Simone穿过港口回城，看见载着军用物资的货车驶入工厂。一个人的离开与整座城市的战争经济，在同一天进入她的视野，但两者的完整关系还没有被说透。

> **Leon：** 我想回来时，至少能告诉自己，我去过一个不是别人替我选好的地方。
>
> **Simone：** 那就回来。修理厂的事，我会记着。

**收束：** Leon离城参战。战后互助与合作修理厂的约定，为返乡及最终老兵运动保留私人联系。

### M09 — The Last Speech / 最后的演讲

![空讲台上留下话筒和半杯水，听众在台下低声交谈](public/missions/m09.webp)

Simone起初是在朋友的车里听见Marcus K的录音。关于黑人自卫、政治自主与殖民压迫的讨论，比要求她无条件忍耐的劝告更接近街头经验。她带着好奇去听公开演讲，却仍坐在离出口最近的位置。

Marcus没有替所有人的生活提供现成答案。他谈论经济控制、公共尊严与自我组织，Simone第一次把房租、警察盘查和自己工作的夜总会放进同一幅社会图景。她在演讲结束后买下一本小册子，却不愿承认自己被打动。

随后，Marcus在政治活动期间遇刺。现场由期待变为恐慌，Simone帮助人群离开，也护送受惊的家属寻找失散亲人。她没有从混乱中看见足以解释全部事件的证据，街头传闻却已经替许多人找好了敌人。

有人在过道里举起一只小皮鞋，问是谁家的孩子。Simone接过鞋，挨排钻到椅子底下去找。等她把那个光着一只脚的男孩交给母亲，台上的话筒还开着，整间礼堂都听得见她喘气。

善后工作让她认识Trey与Robert。Trey想知道她如何让不同街区的青年听从安排，Robert则请她帮忙整理车辆、名单和家属需要的物资。她原本只打算留几个小时，最终做完了几天的事情。

葬礼筹备结束后，两人邀请Simone参与新的社区组织。Trey没有把她的犯罪经历当作天然的革命资格，也没有要求她当场成为另一种人；Robert只问她，是否愿意把已经证明有效的组织能力用在更长久的事情上。

> **Trey：** 你今天已经让很多互不认识的人共同做成了一件事。
>
> **Robert：** 如果他们下星期仍然需要帮助，我们不能每次都等一个人死去才组织起来。

**收束：** 思想启蒙转化为具体合作。Marcus事件是虚构迁置，调查异常不等于给真实遇刺案强加单一历史结论。

### M10 — The Queens' Night / 女王之夜

![霓虹灯下的Velvet街区咖啡馆](public/missions/m10.webp)

Velvet District的通宵咖啡馆是Simone熟悉的安全角落。夜班工人、表演者与无处可去的年轻人会在清晨共用几张桌子；有人没有稳定证件，有人不敢回家，却都知道谁会在门口替自己留一杯咖啡。

警方的驱赶已经持续很久。一次粗暴盘查引发争执，积累的羞辱突然变成公开反抗。Simone赶到时，现场既有愤怒，也有只想把朋友带走的人，她不能把所有人的处境简化成一次畅快的街头胜利。

一位常客落下了手袋。Simone在碎瓷片里摸出袋子时，里面的粉盒已经裂了，储物柜钥匙还在。她追到街角把手袋递过去，对方先问了一句，警察有没有翻过夹层里的信。

冲突结束后，咖啡馆被迫停业，几位常客失去工作，房东借机赶走住客。Simone花钱让部分朋友脱困，却发现暂时支付罚款并不能解决下一晚住在哪里的问题。

她陪一名年轻人回到已经上锁的住处，听见对方说宁愿回到危险的关系里，也不愿继续睡在路边。过去依靠个人忠诚维持的网络，在同时遭受压力时显得异常脆弱。

Evelyn正替被辞退的女招待和遭驱赶的同性恋、跨性别常客收集证词。一名招待把谈好的采访取消了。她的房东不知道她和谁同住。Evelyn沉默了一会儿，当着她的面划掉真名，把抄本也退给了她。少了这份有署名的证词，原本答应见她们的记者没有来。

冲突后，NCPD局长Brennan公开将持续驱赶解释为处理治安投诉。街头警员的偏见与总部认可的政策在这里发生联系，不能把咖啡馆的处境只归因于几名巡警临时失控。

任务结尾，Simone和O'Connor把受损的桌椅搬进仓库，开始清点能供大家共同使用的东西。她原本想把娱乐场所重新开起来，现在第一次认真考虑，是否可以先给这些人建立一个不靠某位老板恩赐的家。

> **朋友：** 我们反抗过了。可我今晚还是没有地方睡。
>
> **Simone：** 那就先把今晚解决，再决定以后谁有权把门关上。
>
> **Evelyn：** 明天我去报社。要是他们非要登个名字，就登我的。

**收束：** 街头反抗转入生存需求。互助住所的起因具体化，避免把性少数解放只写成主角的身份标签。

### M11 — Our House / 我们的家

![住户围坐长桌商量新家的规矩](public/chapters/act-1/velvet-home.webp)

Simone找到一处价格低廉但破损严重的住宅。她用地下经济积累的资金付下最初费用，O'Connor带着工具赶来，其他居民有人打扫、有人修窗，也有人怀疑这不过是另一种依附关系。

第一场住户会议很不体面：厨房怎么分、客人能否留宿、谁来保管钱，几乎每件事都有人争吵。Simone习惯直接决定，却发现这些人愿意接受帮助，不代表愿意把生活再交给一个新的保护者。

有人提议夜里十二点落锁。坐在窗台上的女招待掏出一把硬币，一枚一枚排在桌上，算给大家看她下班赶不上末班车，得走多久才能回家。那晚的第一笔公用开支就这样定了下来，去配六把钥匙。

Evelyn把仓库谈判剩下的复写纸带来。住户决定每张支出单写两份，一张给出钱的人，一张贴在厨房。值夜的女工没法出席晚间会议，便留了个空饼干盒收选票。第一张投进去的纸条要求换掉开会的时间。

Vivian来检查卫生条件，建议先建立最简单的用水、清洁与生病照顾规则。O'Connor承诺照看出入口，但住户要求安全安排不能成为随意检查私人物品的理由。后来最沉重的背叛，由此埋在一次看似成功的协商里。

Trey和Robert带着食物来到住所，看到这里已经出现轮值表、共同账目和临时互助基金。他们把建党筹备讲得很具体：不是只有宣言和枪，还需要能让人每天过下去的组织。

Simone最后没有独自保留住宅的全部决定权。晚饭时，十几个人挤在还未修好的客厅里，有人抱怨菜太咸，有人第一次放心睡着。她加入筹建组织的决定，来自这一天已经发生的生活变化。

> **住户：** 如果这里是我们的家，为什么账本只有你能看？
>
> **Simone：** 那就一起看。钱是我先拿出来的，生活不是。

**收束：** 第一处互助住所成立，Simone与O'Connor进入PLP筹备网络。实践借鉴后来互助住房经验，不能把STAR成立年代提前当成史实。

## 第二幕 · 黄金时代

### M12 — The Panthers / 黑豹

![第一间党部里，筹备成员围着小桌开会](public/organizations/founding-hall.webp)

第一间党部设在普通商铺里。Robert把租约、名单和会议记录摆在桌上，Trey则反复修改组织的政治表述。Simone负责把街头青年带来，却很快发现，过去愿意跟她做事的人，不一定愿意准时参加一场漫长会议。

Franklin带着社区居民的具体需要加入讨论：孩子上学前吃什么，失业者去哪里求助，诊所为什么总在收费时关门。Ed关心的是另一种现实——没有资金、保护和行动能力，任何新组织都会成为现有帮派的猎物。

四位领导人在这一阶段仍能互相听完话。Trey提出方向，Robert给出制度，Franklin带来群众，Ed提供街头资源。Simone在几人的要求间奔走，第一次发现执行政治计划比完成一次街头交易更需要耐心。

Evelyn答应筹办文化夜校，带来的第一份名单却只有她自己。她说，住户请她来谈住房，有人愿意把大厅借给党开会，谁也没答应集体入党。Robert在登记簿上另划了一栏，写下“合作团体”。

招牌挂上去一头高一头低，梯子还没撤，已有个男人进门打听能不能替他找儿子。Robert在刚装订好的登记簿上划掉“入党介绍人”，把第一栏改成了“最后见到他的地方”。

组织公开成立时，党部外的人群并不整齐。工人、青年、邻居和好奇的记者听见相同宣言，却各自理解为不同承诺。Simone没有站在最高处演讲，而是在后面处理食物、座位和突然停电的问题。

夜里，几人围在清理后的桌旁吃东西，谈起未来可能拥有的学校与工厂。没有谁知道组织会走到哪一步。Robert把第一份成员名单存入档案，Simone的名字从此拥有街头之外的另一重意义。

> **Franklin：** 如果他们只在集会那天见到我们，宣言就只存在一天。
>
> **Robert：** 那我们得有一个星期一也能开门的地方。

**收束：** PLP成立，四方合作与Simone跨部门角色确立；游戏职务体系按V5.0设定。

### M13 — Ten Points / 十点纲领

![桌上散放着纲领草稿和居民来信](public/chapters/act-2/organizing-room.webp)

成立后的第一场纲领会议没有采用Trey预想的抽象讨论方式。Franklin带来居民收据和求助信，Robert记录大家重复最多的要求，Ed追问这些愿望如何获得现实力量。Simone坐在门边，听到熟悉的生活困境第一次被写成政治语言。

住房问题引发争论：是要求公平租金，还是改变所有权？就业问题又牵连战争订单和工会门槛。Vivian提醒众人，医疗不只是一间有药的房子，还关系到患者知道自己接受什么、能否拒绝和谁来承担错误。

一位租客带来两张收据。房东照原价收租，另开一张单子收楼梯照明费，楼道里却连灯泡都没有。她请执笔的人跟她回去走一趟，天黑以后再来，看看扶手断在第几级。

Simone尝试把互助住所的经验写进讨论，发现即使同样遭受歧视，人们对家庭、性别与私人生活也存在成见。Audrey尚未替她解决这些矛盾，Robert先要求会议允许每名成员把意见完整说完。

纲领定稿并不意味着所有人已经形成相同思想。Trey把分散诉求组织成明确方向，Franklin坚持留下能够向居民解释的句子，Robert删掉无法执行的空泛承诺，Ed则接受在公共目标之下约束部分行动。

Simone与年轻成员把第一批文本送到商铺、酒吧和学校附近。一个店主问她，印在纸上的承诺什么时候开始兑现。她没有再用宏大的未来回答，只说党部明天会开门，先登记最急迫的事情。

散会前，Evelyn念出一封女工来信。写信的人每周替大家照看孩子，却连旁听的时间都没有。委员会同意把照护列进排班，至于性少数住户能否自行推选代表，会议把它留到下次。Evelyn在纪要的空白处写下日期，请Robert签名。

> **店主：** 这些话我听过很多次。你们准备先做哪一件？
>
> **Simone：** 先把名字和需要记下来。这次得有人回来找你。

**收束：** 十点纲领成为后续任务的生活承诺；具体政治词句为虚构编写，不冒充真实纲领原文。

### M14 — The People's Guard / 人民的卫队

![巡警和行人聚集在西区警察局外](public/factions/ncpd/exterior.webp)

党部不断收到关于盘查、殴打与拘留的求助。Trey与Robert决定开展公开监督执法活动，要求成员理解法律边界、记录现场并保护居民，而不是借组织名义寻求私人报复。

Simone熟悉警察与街头之间互相试探的习惯，却不习惯在围观群众面前约束自己的反应。一次针对年轻人的盘查使Ed的部分追随者情绪激动，Robert反复提醒他们，此刻要守住的是被盘查者的权利。

被拦下的司机举着双手，眼睛却一直往后座瞟。Simone顺着他的视线看见一只小书包，才发现车里还有个女孩。她请街对面的店员把孩子的姑妈找来，一起等到盘查结束。

O'Connor表现出出色的现场组织能力。他记住失散人员、联系家属、安排车辆，甚至在别人只顾争吵时注意到有老人需要离开。Simone因此更加信任他，Trey也开始把更多安全事务交给他。

警察局长Brennan通过公开讲话将组织描绘成治安威胁，地方媒体则对同一段现场记录作出截然不同的报道。居民的感谢与执法机构的敌意同时增加，PLP开始被当作一种能够争夺公共解释权的力量。

现场盘查由Ellis参与。他受到公开监督后感到羞辱，回到分局又被同事讥讽管不住自己的街区。Donnelly要求Simone偿还过去获得的空间，压下集体投诉；她已经不能代表居民撤回要求。

另一次缺乏充分依据的拘留中，Ellis仍签下迎合上级说法的报告。Brennan同时要求统一记录有关PLP的警务事件，为Hale的制度化情报联络提供入口。此时Ellis没有掌握O'Connor的线人身份。

夜里，Robert要求所有人复盘行动。Simone第一次把“没有发生的冲突”也算作成果，而O'Connor递交的完整名单让大家更加依赖他。名单具有保护作用，也在多年后显露出另一种可能。

> **Robert：** 我们出去，不是为了证明自己敢动手，是为了让别人不用因为害怕而闭嘴。
>
> **O'Connor：** 人得先安全回家，会议才有下一次。
>
> **Donnelly：** 你以前来找我，是因为这里有些事只有我能办。现在你说，这正是问题所在。

**收束：** PLP公开自卫与监督形象建立，O'Connor进入安全体系。

### M15 — At the Capitol / 州议会

![州议会大楼前聚集的市民](public/factions/state/exterior.webp)

州议会讨论限制公开携带武器与政治活动的新法案。报纸把PLP照片放在法案报道旁，Robert认为这既是法律问题，也是一次迫使全国看见社区处境的机会。

前往州府之前，党部围绕公开抗议的意义争论。Ed希望展示力量，Franklin担心街区服务因此被忽略，Simone则负责把愿意参加的人与单纯寻求刺激的人区分开。Robert坚持所有人必须知道自己代表什么。

州议会大楼的庄严让许多来自West End的年轻人不自在。摄影记者追着最醒目的成员拍照，普通居民提交的诉求却少有人问起。Simone看到政治传播既能打开空间，也能把真实生活压缩成易于恐惧的画面。

旁听席的门刚关上，书记员就报出了修正案的编号。走廊里的人听不清，靠门最近的姑娘把耳朵贴上去，每听见一句就转身复述。传到楼梯口时，大家才知道连生效日期也被提前了。

Rhode及州政府的强硬立场进入公开辩论。抗议没有阻止所有限制，却使PLP第一次成为全国性新闻。Robert接受采访时努力把议题拉回住房、就业和执法，主持人却不断要求他回答暴力问题。

州议会外，Vance负责州警增援与现场秩序。他要求详细记录人员和事件，将政治诉求压缩成需要管理的风险；州警的警戒安排与Hargrove的国民警卫队职务分开呈现。

回城路上，有成员因受到关注而兴奋，也有人第一次担心自己的工作会受到牵连。党部外等待采访和加入的人变多，原有的几张桌子已经不够。组织获得影响力，也进入更持久的州级政治对抗。

> **Simone：** 他们拍到了每个人手里的东西，却没有拍我们带去的那些信。
>
> **Robert：** 那就得让下一次新闻里，有人把信读出来。

**收束：** 全国关注与州级限制同时增强，为Trey司法危机及联邦政治监控作铺垫。

### M16 — Survival Pending Revolution / 革命之前的生存

![志愿者们在热闹的公共厨房里分餐](public/organizations/survival-programs.webp)

新成员增加以后，党部收到的求助远远超过它的能力。Franklin让Simone暂时放下扩张计划，陪他走访最早来过党部的几户居民。他们不是缺少政治口号，而是缺食物、住房和能够维持生活的工作。

两人从一个公共厨房开始，把熟悉的夜生活供货关系转成食品来源，再邀请失业居民共同处理采购、制作和分配。Simone原本用人情解决一切，Franklin却要求把账本和决定过程留给参加劳动的人看。

第一车捐来的是整袋干豆子。厨房只有两只小锅，泡了一夜的豆子把锅盖都顶翻了。Simone挨家去借，最后从一家歇业的餐馆推回来一口大汤锅，锅沿上还拴着老板的行李牌。

Ed提出继续提供地下经济收入，认为不能在合作社尚未站稳时放弃现成资金。Franklin接受过渡，却要求说明来源与退出方向。Robert把临时合作写进财政规则，Trey出面维持仍然脆弱的平衡。

曾经替Simone做事的街头伙伴被安排进入修理、运输和商店工作。有的人第一次拿到稳定报酬，有的人嫌规则太多，还想保留旧生意。Simone必须承认，给出一份工作并不自动改变所有人的生活习惯。

第一批服务开门时，居民既感谢，也提出更多要求。Franklin没有把他们描写成等待革命拯救的人，而是邀请他们自己参与管理。Simone开始理解，社区建设的困难不在花掉一笔钱，而在让这件事以后不必只靠她。

> **Franklin：** 如果你明天不在，这个厨房还会开门吗？
>
> **Simone：** 以前没人这样问过我。

**收束：** 生存计划启动，犯罪资金向公共用途和自主生产转型；项目年代按架空黄金时代提前。

### M17 — Breakfast for the People / 人民的早餐

![公共厨房里，孩子们围桌吃早餐](public/chapters/act-2/morning-table.webp)

免费早餐中心开门前一晚，食材还没有全部到齐，厨房的炉子也出了故障。Simone和志愿者忙到深夜，Franklin挨家联系家长，Robert重新排值班表。孩子们早上会来，不会因为政治计划尚未完善就少饿一天。

第一天有人担心食物附带政治条件，也有家长因为需要上早班而不好意思停留。工作人员让孩子先吃饭，再耐心解释登记只为安排食物与照护，不把他们当作展示组织成就的布景。

一个小男孩把鸡蛋揣进外套，坐下时压碎了。他红着脸说妹妹还没到上学的年纪，门口那张告示只写了学生。负责盛饭的阿姨递给他一个带盖的杯子，叫他明早把妹妹也领来。

Ed带来缺少的物资，Trey坐在小桌旁听孩子谈学校。几位领导人难得不用讨论危机，而是为一只坏掉的水壶和谁切水果更慢互相取笑。Simone在短暂的日常里看见组织最接近理想的样子。

早餐项目仍面临邻近商户的疑虑、志愿劳动疲惫和外部检查。Franklin邀请批评他们的居民来轮值，而Robert要求把卫生和采购问题认真处理，不能用政治敌意解释每一个真实失误。

几天后，一名原本羞于进门的孩子主动帮忙收拾桌子。庆祝会上，Evelyn替四位领导人和Simone拍了张照片。相机只剩最后一张底片，没拍到天不亮就来备餐的人。照片洗好后，她把它翻过来，请每个人在背面签名。

> **孩子：** 明天还会有吗？
>
> **Franklin：** 会。要是我们来晚了，你就到门口喊我们。

**收束：** 黄金时代获得具体情感记忆；早餐中心成为今后繁荣、轰炸和尾声回望的共同地点。

### M18 — Medicine for the People / 人民的医疗

![社区诊所的候诊室](public/chapters/act-2/community-clinic.webp)

厨房不断遇到生病的孩子和无法承担检查费用的成年人。Simone找到一间可以改成诊所的旧商铺，Helen Morris愿意负责医学工作，但先说明：组织不能因为付了房租，就决定病人的治疗。

Vivian带着同学来做志愿工作，在这里第一次把大学训练与姐姐的生活联系起来。她发现不少居民并非不愿治疗，而是过去的收费、羞辱和不透明记录使他们不再信任医院。

候诊的人里有位码头工，护士每叫一次号，他就往墙上的钟看一眼。轮到他量血压时，招工的卡车已经开走了。Vivian在门口的值班表上添了一行，问同学谁愿意下周五点半来开门。

诊所筹备期间，Vivian回大学参加Audrey主持的公开讨论。她们此前已经在读书会中谈过知识与权力，如今患者的隐私、筹款和研究记录让这些问题有了具体面孔。Audrey联系愿意协助的师生，也谈起她与Trey、Robert围绕社区自主和组织责任的长期争论；Vivian看见，姐姐所在的党与大学之间早已有不同人的交往。

诊所试运营时，大学邀请的Caldwell来访。这位著名公共卫生专家表达赞许，也用温和语气提醒年轻人不要轻易怀疑专业制度。Vivian起初对他的知识与履历抱有尊敬，尚未把他与Isaiah的项目联系起来。

一位患者要求Simone不要把自己的病情写进党员档案。她原本想方便筹款，Helen却支持患者拒绝。Simone第一次明确把服务对象的隐私与组织宣传分开，即使这让申请资源更加困难。

诊所开门的晚上，Vivian留下整理病例，发现某些老人提到的长期政府检查和Isaiah非常相似。她把疑问记下，没有向姐姐宣布重大阴谋。医学调查从此有了持续接触患者的现实基础。

> **Helen：** 帮人看病，不代表我们有权替他决定所有事情。
>
> **Vivian：** 连“被帮助”也应该有选择，对吗？
>
> **Audrey：** 把你看到的问题带回来。课堂里的讨论，也要经得起这些人的生活。

**收束：** 社区诊所与独立医疗原则确立，Caldwell以可信学术权威登场，后续反差因此成立。

### M19 — Four Panthers / 四只黑豹

![四把椅子围着党部的会议桌](public/storylines/revolution/founding-table.webp)

Blackwood的第一批公共服务逐渐稳定，Trey邀请核心干部共进晚餐。Robert带来新账目，Franklin还没坐下就谈起下一条街的住房，Ed则开玩笑说所有人都忘了钱最初从哪里来。

玩笑很快变成真实争论。Franklin希望把更多资源投入合作社，逐步结束地下经济依赖；Ed认为外部威胁没有减少，不能削弱保护组织的行动力量。Robert担心两个部门各自控制资金，中央制度会失去意义。

Franklin拿四只空杯子分别压住四张预算单，把桌上剩下的零钱推到中间。Ed拨走修车的钱，厨房那边立刻少了一周的煤气。大家又把钱推回去，这回换Franklin先分。

Simone被要求说明街头伙伴转入合法工作的情况。她不能只讲成功者，也必须承认有人借组织名义牟利。过去的私人忠诚与新的公共责任开始冲突，四位领导人却仍愿意把问题放在同一张桌上。

Trey分别承认几人的贡献，提出过渡安排，而不是把某一方一次性判为革命的敌人。Robert记下讨论结果，Franklin愿意延后部分扩建，Ed也接受更透明的账目检查。

会议结束后，他们一起收拾餐桌，继续谈无关政治的旧事。Simone帮Robert保存那张早餐中心合影。她后来会想起，真正的黄金时代不只是设施最多的时候，也是这些人还能互相开门、互相等待的时候。

> **Trey：** 今天我们还坐在一起，就别急着把分歧当成背叛。
>
> **Robert：** 我会把每一项都记下来。包括谁答应了洗盘子。

**收束：** 四方合作的高点与独立矛盾同时展示；不能把日后的争权全部解释成O'Connor操纵。

### M20 — Free Trey / 释放特雷

![法院前，志愿者为等候的家属送上热饮](public/missions/m20.webp)

一次与警方有关的严重冲突使Trey被捕。消息传到党部时，成员掌握的情况并不完整：有人看到受伤者，有人只听到枪声，报纸已经印出最先的结论。Simone必须先确认人员与家属的情况，而不是用愤怒代替事实。

Harrington以维护治安的姿态推进案件，把Trey的个人责任与整个组织的政治性质绑在一起。律师要求谨慎，Ed主张迅速制造全国声势，Franklin担心社区服务因为领导层全部离开而停止。

庭警只肯再放两个人进去。排在最前面的青年把位置让给Trey的家人，自己留在台阶上，每逢有人推门出来就问一次休庭时间。到下午，他已经替三户人家打过电话，请邻居去学校接孩子。

Robert接下日常领导工作。他一面组织法律援助与公开声援，一面要求厨房、诊所、工资和房租照常支付。Simone第一次看到，失去精神领袖以后，革命不会暂停生活账单。

探视中，Trey试图保持镇定，问的却是早餐中心是否仍在开门。狱外的Free Trey画像不断扩大他的象征地位，狱内的他却越来越依靠信件了解组织真实变化。

任务结束，Robert主持没有Trey在场的中央会议。Franklin与Ed暂时接受接管，却各自带着新的要求。O'Connor整理探视和安全名单，Hale则把PLP从犯罪关联对象进一步列入政治调查的中心。

> **Trey：** 别让他们每天只看见我的脸，却吃不到原来那顿早饭。
>
> **Robert：** 我们会把事情继续做下去。可这次得学着不等你作最后决定。

**收束：** Free Trey运动开启，Robert第一次接掌最高领导权；组织的精神象征与实际行政权开始分离。

## 第三幕 · 空缺的王座

### M21 — Three Men, One Party / 三个人，一个党

![党部会议桌前空出的主位](public/chapters/act-3/empty-chair.webp)

Robert接管后做的第一件事，是让所有部门按时提交账目与工作报告。过去由Trey一句话协调的事情，现在必须经过会议、签字和争论。许多人承认他的职务，却仍习惯在真正困难时问Trey会怎么想。

Franklin要求扩大社区代表在财政决策中的发言权，理由是公共服务离不开居民参与。Ed则要求行动部门保留机动资源，认为正式制度无法应对街头的变化。两人的主张都包含现实需要，也都扩大了自己的权力基础。

Simone来回处理三方的决定。一笔修理厂收入究竟归中央、合作社还是用于保护街区，几个人能够给出三种不同答案。她意识到，组织已经无法把所有矛盾都归结为谁更愿意为人民做事。

修理厂的会计送来了三张批条，同一个星期五，同一笔收入，底下签着三个不同的名字。她把当天要发的薪水先数进信封，剩下的钱摆在桌上，请三个人当着工人的面再签一次。

Robert任命O'Connor为安全事务主管，希望稳定总部和各部门联系。O'Connor表现得勤勉可靠，既陪Franklin走访，也替Ed协调人员，还把整理好的信息送到Robert桌上，成为少数能够接近所有权力中心的人。

结尾，一封Trey的狱中来信被公开朗读。每个人都听见自己认同的部分，却没有谁能完整代表缺席的作者。Robert收起信件，继续主持会议，空着的椅子仍然比在场的人更有权威。

> **Robert：** 如果每一笔决定都要寄到监狱里，我们只是在替一张空椅子工作。
>
> **Franklin：** 那就让真正做事的人也坐到桌边。

**收束：** 三方竞争开始。O'Connor通过实际工作进入核心，不把党内分歧写成单纯的渗透产物。

### M22 — The Machine / 政治机器

![市长与社区代表在长桌旁会谈](public/factions/bellandi/interior.webp)

Anthony Bellandi Jr.就任市长之后，Clarence联系Simone，安排她代表PLP参加社区改革的正式会谈。走进市政厅，她先看见熟悉的Clarence，随后才被介绍给Bellandi Jr.、Sr.及其他到场的家族政治人物。服务处里听过的那些姓氏与电话，在此变成了具体的人和公职。

年轻市长愿意资助食品、住房与医疗项目，希望证明有限改革可以缓解城市冲突。附带条件是接受市政审计、人员管理和对部分设施的行政安排。Robert看到合法资源与公共认可，Franklin则担心群众组织失去自主性。

Simone陪市长参观Blackwood。居民没有统一欢迎他：有人感谢可能到来的住房维修，有人拿出多年未被处理的投诉，还有商户担心合作社获得不公平优势。市长第一次面对无法靠一次合影解决的矛盾。

一户人家领市长进厨房，请他把水龙头拧到头。等摄影师收起相机，管子里才咳出一股锈水。女主人接了满满一瓶，拧好盖交给随员，约他修完以后再来喝杯咖啡。

Bellandi家族内部也出现争论。父亲强调既有关系的稳定，Vincent追问土地与合同，Elizabeth认真听取志愿者关于妇女劳动和公共服务的意见。Simone必须分别保持联系，而不能把“家族态度”当成一个可直接读取的答案。

合作可以接受、拒绝或限定于具体项目，但任务都以一场公开说明会结束。Simone必须向居民解释资源从哪里来、谁能决定用途。她获得了一条通向市政权力的通路，也因此需要承担更高的透明责任。

Redmond带来一份青年就业项目的候补名单参加市政会谈。市长希望把社区改革变成新政府的成绩，Redmond要求培训岗位按公开条件录用，并争取黑人组织在执行中的席位。Simone看见这位熟悉的社区组织者如今以独立议员身份向市长提出条件；早年的合作没有抹去他自己的选民授权，她仍须分别回应居民需要、党内自主与市政资金规则。

> **市长：** 我能给你们一笔预算，但市民也有权知道它去了哪里。
>
> **Simone：** 那他们也该知道，为什么有些钱几十年都没有走到这条街。

**收束：** 有限市政合作形成，资助速度与组织自主之间的张力延续至重建和终章。

### M23 — War Profits / 战争利润

![军工企业的厂房与装卸区](public/factions/capital/exterior.webp)

军工集团的公开活动邀请地方政治人物、工会和社区代表参加，Simone因Bellandi关系得以进入。大厅里展示新设备、就业数字与政府订单，窗外港口则不断装载战争物资。

Charles Whitaker把企业增长描述成全城共享的繁荣，工人代表却私下谈到加班、伤病与岗位门槛。Simone发现，一些家庭靠战争订单获得稳定工资，另一些家庭则把年轻人送去同一场战争。

她带着合作社运输方案寻找商业合同，被要求先处理既有承包商与地方关系。Franklin希望借合法订单扩大自主生产，Ed认为这不过是另一群需要街头保护的富人，Robert则要求不能用政治口号代替对合同风险的判断。

接待员给来宾看了一块打磨得锃亮的金属样件。陪同的工人翻过来，拇指停在背面的冲压号上。他说这一批全是夜班赶出来的，订单只剩两个月，家里的分期付款还得付两年。

Leon寄来的信在任务中穿插出现。他没有描绘新闻里那种整齐战争，而是谈天气、同伴和想回家的念头。Simone在企业酒会上读到这封信，意识到利润与代价从来没有平均落在同一群人身上。

任务以一次工人家庭的走访结束。对方既反对战争，也害怕工厂停工。Simone无法用一句拒绝军工经济解决他们的生活问题，战争与社区建设因此成为持续矛盾，而不只是一个可以轻易揭穿的阴谋。

> **工人：** 我不想再有孩子去那边，可我下个月的房租也在那张订单上。
>
> **Simone：** 那就得想出一种，不靠他们继续打仗也能活下去的办法。

**收束：** 战争经济被写成结构性利益问题。Hale没有发动战争，地方资本也不只依附他个人。

### M24 — The Missing Records / 消失的记录

![Vivian逐页比对多年的就诊档案](public/storylines/medicine/clinic-records.webp)

Vivian在大学整理旧档案时，再次见到Isaiah医疗卡上的项目编号。起初它只是几份重复登记，随着查阅深入，几十年的检查记录却不断出现，完整治疗资料反而十分稀少。

她请Bennett教授帮助理解这些资料。教授承认记录存在疑问，却提醒她区分缺失、疏忽与被有意隐瞒的治疗。Vivian因此开始逐一核对患者经历，而不是直接给项目下结论。

社区诊所让她能够接触更多老人。不同人描述了相似的承诺：免费检查、交通安排和对“坏血”的模糊解释。Isaiah仍相信研究者是帮助过自己的好人，不愿把几十年的信任轻易推翻。

一位老人说，每次坐车去检查，回来都能领一张午餐券。他从旧外套里摸出没舍得用的最后一张。券上的日期恰好落在病历空白的那一年，背面还印着承办医院的名字。

Simone想利用组织关系取得更多文件，Vivian拒绝在没有患者同意时把名字交给政治部门。姐妹第一次因调查方法争论，随后同意分工：姐姐提供安全的接触空间，妹妹保管医疗资料并决定研究步骤。

任务末尾，Vivian把不同年代的记录铺在宿舍地板上。她还没有完整证明不当研究，却已经确认这不是Isaiah一个人的孤立问题。与此同时，一封要求她停止接触部分材料的通知来到研究室。

> **Isaiah：** 如果他们没有给我治病，那我这些年到底在等什么？
>
> **Vivian：** 我还不能回答你。但我会先把能证明的事情找出来。

**收束：** 医学调查从私人疑问升级为有程序的研究，保留证据不足与受害者不愿相信之间的情感冲突。

### M25 — In the Name of Science / 以科学之名

![大学研究室里摊开的实验记录](public/factions/medicine/interior.webp)

Caldwell回到大学作公开演讲，谈公共卫生研究如何为社会带来长期利益。Vivian坐在过去最愿意向他请教的学生席上，这次却带着整理好的记录和无法回避的问题。

会后交流中，她询问知情同意、治疗缺失和患者是否真正了解项目性质。Caldwell不直接否认材料，而是强调年轻研究者不理解历史条件、长期观察价值以及行政记录的复杂性。

Vivian从讲义里抽出附录，请Caldwell指出病人可以退出研究的那一栏。他把纸翻到背面，又翻回来，请助教去取另一版表格。直到下一场课的学生进门，助教也没有回来。

学术压力随后出现：部分材料暂时无法调阅，她在项目中的工作受到重新安排，有人好意劝她不要毁掉自己的职业前途。Bennett没有替她许诺安全，只帮助她区分能公开的问题和仍需查实的指控。

Vivian第一次把调查细节完整告诉Simone。姐姐立即把它理解成一个可以找人施压的目标，妹妹却指出，哪怕Caldwell消失，患者仍需要完整记录、治疗与说出自己经历的机会。

结尾，Vivian回到诊所，与Helen一起听完一名患者的叙述。她决定继续，但改变了调查的中心：不再只是证明一名教授说谎，而是恢复长期被权威语言覆盖的人的选择和尊严。Caldwell开始把她视为真正的威胁。

> **Caldwell：** 你不能用今天课堂里的几句话，审判几十年的专业工作。
>
> **Vivian：** 那也不能用几十年的工作，解释为什么病人一直不知道自己参与了什么。

**收束：** Caldwell的权威辩护与制度性阻力成形；后续与Hale的掩盖合作不被提前写成实验最初动机。

### M26 — I Am a Man / 我也是一个人

![市政清洁工在街边歇脚，身后堆着待清运的垃圾桶](public/missions/m26.webp)

市政工人长期承担最脏、最危险的工作，却得不到相应工资和保障。一场严重的工作事故让已经积累的愤怒公开化，工人决定停工，并要求城市承认他们首先是有家庭、有尊严的人。

一名清洁工把工作靴脱在市政厅台阶上，往外一倒，鞋里积了一整天的污水顺着石缝淌下去。劳资代表说工靴每年发一双。他弯腰把靴底掰开给前排看，这双才穿了六个星期。

PLP是否全面支持罢工引发讨论。Robert担心组织资源不足，Ed认为街头压力才会迫使市政厅让步，Franklin则要求先听工人自己的安排。Simone被派去联系各方，发现工会内部也存在种族与职位分歧。

Michael Kingwood来到New Carthage支持工人。他与Trey、Ed的政治语言并不一致，却认真听取Blackwood的社区实践。Simone原先以为这位牧师只会劝人忍耐，交谈之后才看到非暴力行动背后的组织与坚持。

游行前，工人家庭担忧失去收入，厨房和诊所开始承担更多支持。Simone把这些实际需求连接到Franklin的群众网络，政治联盟不再仅靠同意某一种理论建立。

一次公开讲话结束后，Kingwood答应继续协助谈判。任务最后没有预告他的死亡，只让玩家与工人一起收起标语、分发晚餐，短暂相信不同道路的人仍可能为了同样的生活目标站在一起。

Redmond为罢工工人安排与议员、家长和教会组织的会面。他支持消除工资和晋升歧视，却也担心市政预算僵局拖垮已有服务。工人要求他在公开场合表态，而不是只带回一次谈判机会；他最终支持工人的基本诉求，并承担与市长盟友关系恶化的代价。

> **Kingwood：** 他们要求的不只是薪水，是不再被当作随时可以替换的东西。
>
> **Simone：** 那我们明天还得给他们的孩子准备早餐。

**收束：** 劳工运动与民权运动建立直接关系，为M27的死亡和全城反应提供情感及组织前置。

### M27 — The City Burns / 燃烧的城市

![橱窗破碎的街道上，居民俯身清扫玻璃](public/missions/m27.webp)

Kingwood遇刺的消息传来时，罢工支持者正在筹备下一次集会。电话在党部与教会间不断响起，Simone赶到工人家庭所在的街区，看见刚刚一起游行的人已经无法相信此前的和平承诺。

城市很快出现哀悼、抗议、抢掠与执法冲突。任务中的不同居民并不共享一种情绪：有人要继续组织，有人愤怒地砸毁商店，也有人整晚守着自己赖以生存的铺面，害怕另一场损失。

Robert要求维持纪律和公共服务，Franklin试图把悲痛转为持续群众行动，Ed认为组织必须回应国家暴力。Simone在他们的不同命令之间救助居民，也面对旧街头伙伴借混乱牟利的行为。

市政府要求恢复秩序。前一天还在同一张桌上谈合作的商户和党员，今天各自接到市长办公室的电话，要求他们为街上的损失负责。Hale把这些通话记录也列进了调查范围。

Donnelly以保护西区为由扩大搜查和拘留，把损坏商铺、抗议和普通围观混在一起处理。事后，他要求警员统一报告口径，Ellis看到所谓街区经验正在成为拒绝公开解释的理由。

动荡期间，Redmond把服务处临时改成家属联络点，推动停止不分对象的拘捕，同时在广播中呼吁居民回家。有人因他的协调找到失散亲人，也有人质问他为什么要求街头平静，却无法保证警察停止施压。Simone与他共同安排居民避险，争论仍留到天亮之后。

一个母亲打来电话，说儿子穿着红毛衣。联络点的墙上已经钉了三张写着红毛衣的纸条。她想起来儿子早上出门时袖口开了线，自己拿蓝线补过。医院那头的人终于在走廊里认出了他。

天亮之后，Simone经过前一天尚在营业的商店，看到居民一边清理碎片一边继续生活。工人的诉求没有因为Kingwood死亡而自动实现，PLP内部也没有因为共同悲痛而真正统一。

当晚，家属联络点换班前，Evelyn核完最后一批电话。还有三户人家没有消息。Ed站在街对面等Simone，问她愿不愿意跟自己去西区警察局。

> **Franklin：** 悲伤会把人带到街上，可要让他们下星期还在一起，我们得做更多事。
>
> **Evelyn：** 我答应他们，找到人就回电话。

**收束：** 罢工委员会仍在寻找被拘留的工人。Robert要求守住联络点，Ed却要Simone和他一起行动。

### M28 — West End Precinct / 西区警察局

![Simone握着电话，街对面是受损的西区警察局](public/missions/m28.webp)

联络点的电话又响了。Ed说再等下去，明天还会有新的名字。Simone知道Robert没有同意这次行动。她把值班交给别人，跟Ed走了。

当晚，Simone与Ed一起参与了对西区警察局的袭击。她回到互助住所时，收音机正一遍遍播报警局的伤情。值夜的女工在台阶上坐下来，拿湿毛巾擦她袖口的血。Simone说不出那是谁的血。

第二天，Robert把两人叫进党部，追问谁授权他们代表全党行动。Ed把椅子往前挪了挪，想一个人答话。Simone打断了他。窗外有人喊他们的名字，Franklin起身把窗关上。

Evelyn从医院带回三张电话条。Simone挨个拨号。最后一位母亲认出了她的声音，问她昨晚为什么没守在电话旁。她把自己去了哪里说了一遍，听筒那头很久都没有声音。

电话那头终于又传来声音。那位母亲问她手边有没有纸。儿子的衣袋里有一把黄铜钥匙，柄上缠着两圈蓝线。Simone把这句话抄在三张电话条背后，挨家医院托人去失物处再看一次。

律师分别约两人谈话。Ed可能重新入狱，Simone也要面对调查。回家路上，她看见那位母亲仍在联络点等人，便拉过一把椅子，和她一起等到换班。

> **Ed：** 他们没有等我们准备好才动手。
>
> **Robert：** 我问的是谁同意了。
>
> **Simone：** 我同意了。你别光看他。
>
> **Evelyn：** 这三个电话，你跟我一起打。

**收束：** Simone承认是自己决定参与袭击。党内开始追究授权责任，警局案的传唤接连送到。

### M29 — Coming Home / 回家

![返乡的退伍军人在修理厂里工作](public/storylines/veterans/homecoming-workshop.webp)

Leon返乡时没有提前告知所有朋友。他提着行李走出车站，发现街区的商店换了招牌，熟悉的朋友有些已经不在，而Simone正在指挥人给合作社搬设备。

Simone把一摞警局案的律师函塞进车门，才腾出座位给Leon。她原想先把事情告诉他，看到他在后视镜里盯着一辆警车，便关了收音机，问他要不要把车窗摇下来。

欢迎晚餐很快暴露出彼此的隔膜。朋友希望听战场故事，Leon却不愿成为娱乐；有人把军人一概视为战争帮凶，他则觉得自己替别人承担的东西被轻易否定。

Simone按照从前约定带他看修理厂，发现他的工作能力仍在，持续噪音和突如其来的动静却让他难以适应。她不能用一句“回家就好了”解决战争留下的变化，也不能替他决定何时讲述经历。

Simone从柜底拖出那只旧工具箱。Leon没试锁，手指先探进衬布底下，把那只小套筒捻了出来。隔壁工位传来一声排气管回火，他蹲在车旁，好一会儿才把套筒安到扳手上。

就业、福利申请与医疗手续让Leon不断被不同办公室推来推去。Vivian与Helen提供专业协助，Franklin邀请他参与老兵互助，Robert则提醒党员不要把老兵需求只当作政治宣传材料。

结尾，Leon在修理厂替另一名退伍者修车，两个人的交谈比任何欢迎仪式都自然。他同意留下帮忙，却说自己想组织一个由老兵决定需求的团体。Simone终于能够兑现修理厂约定的一部分。

> **Leon：** 我回来了，不代表那边已经过去了。
>
> **Simone：** 那我们就先不逼它过去。你想做的第一件事是什么？

**收束：** Leon由孤立返乡者走向互助组织者，其主体性独立于PLP，最终运动由自身经验推动。

### M30 — Another Kennedy / 另一个Kessler

![竞选列车旁，一名男子举着收音机，候车的人屏息听着](public/missions/m30.webp)

Robert F. Kessler的竞选活动来到城市附近，吸引希望延续民权、反贫困与反战改革的人。Vivian对公开制度仍保有期待，Simone则通过市政关系接触活动组织者，看到合法政治如何调动资源与注意力。

PLP内部对是否参与活动意见不一。Robert Shaw认为不能放弃一切制度通路，Franklin关心候选人是否真正支持基层服务，Ed则警惕被大型政党利用。两位Robert在同一场公共讨论中被记者反复混淆，也显示媒体对地方组织的陌生。

Simone陪居民向竞选工作人员提出住房与就业问题，得到的既有认真记录，也有熟练回避。她逐渐理解选举并非空无一物，却同样无法靠候选人的个人魅力替代持续组织。

列车就要开了，随员隔着车窗收走最后一封信。一位妇人追着车走了几步，要他在回执上签名。等他把纸递回来，铅笔只来得及写下一个姓，妇人把那张纸夹进了租约。

Kessler随后在竞选期间遇刺。不同于序章那次全家围着广播的震动，这次Simone已经知道许多为活动付出劳动的人，能够看见又一次政治希望的中断如何落到具体生活中。

任务结束，Robert Shaw把尚未完成的政策材料带回党部。Ed认为这证明公开政治毫无意义，Robert却没有接受这一结论。两人日后的路线争论在这里获得新的私人记忆。

> **Robert Shaw：** 一个人被杀了，不代表我们可以把所有愿意改变的人也一并放弃。
>
> **Simone：** 但他们已经不知道下一次该把希望交给谁。

**收束：** 保留英文原题Another Kennedy，游戏人物仍为Robert F. Kessler；不把真实遇刺案责任并入虚构阴谋。

### M31 — Law and Order / 法律与秩序

![小餐馆里的顾客望着电视上的大选报道](public/missions/m31.webp)

1968年选举使电视与街头都充满“法律与秩序”的口号。Whitmore把序章大学事件改写成自己抵抗联邦权力的政治资本，利用城市冲突争取更广泛支持。

Simone在不同街区送材料，听到完全不同的忧虑。商户担心损失，失业者害怕进一步被排除，年轻人对选举失去信心，工人家庭则在战争收入与反战要求间摇摆。

餐馆老板把电视音量调大，正在擦柜台的女儿叫他关小些。她给宵夜班的客人留着一条电话线，好让家里人知道该去哪儿接班。每当画面切到西区的火光，电话就响个不停。

Noland最终胜选，但他要到1969年才就任。新闻里的权力交接并不立即改变党部的工作，州政府与Hargrove却开始以新的政治风向为强硬措施寻找支持。

Hale与地方机构接触增加。他不直接指挥州长，也没有能力决定每一种政策，但能够将不同部门的恐惧与利益带到同一张协调桌上。Simone暂时只感到检查变多、合作变难，尚未看到完整的Black Winter结构。

选后会议快结束时，Ed的律师送来新的传唤通知。警察局遇袭案一直没有结案，重新入狱的可能越来越大。Ed把自己那份会议记录留给Simone，只抽走了夹在里面的那张早餐中心合影。

> **Robert：** 他们想过安稳日子。我们得听明白，谁把这件事变成了选票。
>
> **Ed：** 选举结束了。我的案子还没有。

**收束：** Noland胜选，尚未就任。警局案再次传唤Ed，他面临重新入狱的风险。

### M32 — Exile in Cuba / 流亡古巴

![Simone和同伴在餐馆里收听来自古巴的广播](public/missions/m32.webp)

Simone在早餐中心收完最后一张桌子，发现Ed还坐在角落里。多年来，谁能赊货、谁肯担保、谁的话要打个折扣，都是他教她认的。今天他只问了一句，要是自己回了监狱，她打算怎么办。

律师来电催Ed到庭。Ed走前说，自己不会再回那间牢房。Simone把他忘在桌上的外套追到街口，他却已经走了。她没有跟他走，第二天照约去见了自己的律师。

几天后，收音机里传来他的声音。Ed已经出逃古巴。广播员把同一段声明放了两遍。第二遍还没播完，夜总会的经理就到了门口，问Simone这个星期工钱该找谁领。她说她还不知道。

广播收尾时，Ed挨个念出几家店的旧称呼，向国内的伙伴问好。修理厂老板听完就打来电话，问明天还有没有人敢把车送来。Simone刚把听筒放下，铃又响了。

桌上多了一份追查Ed国内联系的通报。最后一页列着Blackwood的合作社和诊所。Robert认出其中好几个名字来自当年的公开募捐名单。

Franklin从抽屉里找出旧传单，和Simone挨个核对机构名称。连早已搬走的诊所都按旧地址列在通报上。街坊问周末的庆典还办不办，Robert让他们自己投票。傍晚，孩子们又把彩旗挂了起来。

> **Ed：** 你留在这儿，他们也会来找你。
>
> **Simone：** 已经有人在找我了。你倒是说说，我该怎么跟他们解释？
>
> **Franklin：** 他们管这叫联络网。你翻过来，背面是给孩子买牛奶的收据。

**收束：** Ed在古巴流亡，仍保留党籍。Black Winter借追查他的国内联系扩大行动。Simone暂时没有答应接管生意。

### M33 — The Promised Land / 应许之地

![Blackwood庆典当天的街市](public/chapters/act-3/blackwood-before.webp)

Blackwood举行社区庆典。Simone沿着自己曾处理帮派纠纷的街道走过，如今这里有早餐中心、诊所、修理合作社和居民会议室。一个过去替她讨债的青年穿着工作服，抱怨起供应商交货太慢。

Franklin带她逐个看还不完美的成果：住房仍漏水，账目仍有争执，有人对集体管理不满，但越来越多人不再必须依赖犯罪关系才能生活。城市变化通过这些普通抱怨显现，而不是由一段宣言宣布成功。

孩子们在一面粉刷过的砖墙上量身高。最矮的那个嫌铅笔印太低，踮着脚不肯下来。Franklin从口袋里掏出木工尺，答应明年庆典还在这块砖上量，谁也不许趁他不在把墙刷了。

Franklin走不到街角就被邻居拦住道谢。Vivian在诊所前分发传单，Robert等着致辞，Evelyn却把话筒交给一家托儿所的夜班女工。她讲到一半，两个便衣来问谁给流亡的Ed寄过钱。女工把话筒握得更紧了，念完了每一个帮托儿所补过屋顶的人的名字。

Vivian在庆典间隙收到公共卫生内部人士的消息，终于获得能够支持部分怀疑的材料。她没有立即上台公开，而是先与Helen讨论怎样保护患者与核验记录。Simone答应给她时间。

黄昏时，Franklin提出把经验带到South Side、Uptown和港区。Simone望着第一次真正热闹起来的街道，想起互助住所里那张争吵不断的餐桌。远处的政府文件与资本会议已经把这里视为政治问题，但这一天先属于居民。

> **Franklin：** 看见了吗？他们开始抱怨未来了，不只是抱怨怎么熬过今晚。
>
> **Simone：** 那就让他们把抱怨也写进下一次预算。

**收束：** 第一次繁荣必须被充分体验，形成M34无法替代的物质与情感损失；不把社区理想化为没有内部问题的乌托邦。

### M34 — Blackwood Massacre / 黑木区大屠杀

![轰炸过后，街坊们在受损的房屋前聚集](public/chapters/act-3/blackwood-after.webp)

追查Ed的通报变成了联邦行动的理由。Robert在广播里听见官员把接济过囚犯家属的厨房称作海外指挥的据点。Evelyn打电话要求更正，电台请她明早再来。还没等到天亮，街区就停电了。

Blackwood先经历异常密集的检查和相互矛盾的通知。市政府内部围绕紧急措施争执，部分居民不愿离开刚得到稳定生活的住房。Simone试图确认消息，却没有任何一个部门愿意解释整套行动的全貌。

架空的联邦军事行动最终发生，Blackwood遭到轰炸。任务不把灾难处理成可以通过击败一个指挥官取消的关卡；玩家看到的是熟悉的店铺突然成为废墟，刚刚建立的诊所停止工作，以及无法同时回应的求救。

Simone的行动中心是寻找家人、协助平民和组织临时安置。前期形成的车辆、医疗人员与邻里互助决定她能联系到谁，但不能让灾难毫无代价地消失。Vivian转入伤者照护，部分研究材料在破坏中遗失。

一面院墙还立着，墙脚散着几截彩色粉笔。Simone认出那排量身高的刻度，才弄清自己站在学校后院。她翻过倒下的铁门，把跟在身后的几家人领到从前送早餐的那条小路上。

Hargrove参与州级行动及其后的军事管制。不同机构在灾后互相推卸责任，Hale的完整协调作用尚未公开。Simone看见执行人员也有犹豫与冲突，国家暴力不是所有个体共享同一种思想。

Brennan批准部分地方情报共享及市警配合，Vance负责州警道路控制和机构联络。居民质问伤者何时能够通过警戒线、警告是否被上报；这些问题分别指向市警、州警及州武装的具体选择，不把他们合为由Hale统一指挥的部队。

互助住所的饼干盒装满了寻人条。Evelyn把老人、小孩和伤员的去向分别抄给几处安置点。有人提出把所有住户姓名交给电台，她把纸摊开，让愿意公开姓名的人自己拿笔。Simone在第一行认出了当年取消采访的女招待。

天亮时，Franklin从临时安置点赶来，与Simone站在早餐中心的残墙前。他没有用“还可以重新建造”安慰她，而是承认失去的人不会回来。然后他提出，Blackwood若始终只有自己，就会始终容易被孤立。

> **Simone：** 我们花了那么多年。
>
> **Franklin：** 是。所以接下来不能只让这条街替我们记得。

**收束：** Ed出逃是行动的直接导火索。轰炸由联邦方面决定，具体授权仍有疑点。谁在此前筹划、谁借机扩大行动，要等M58的文件公开。

## 第四幕 · 黑暗时代

### M35 — From the Ashes / 从灰烬中重生

![居民和救援人员围桌商议重建](public/chapters/act-4/rainbow-relief.webp)

灾后第一场重建会议在临时食堂举行。地图上标着倒塌房屋与失踪居民，桌边的人却首先争论在哪里过冬。Simone过去习惯把钱投到最需要的地方，现在发现几乎每一处都同样急迫。

Franklin组织居民清点仍可使用的设备、找到愿意继续工作的成员，再联系未受损的街区提供协助。有人希望尽快恢复过去的Blackwood，也有人觉得旧模式已经证明无法保护他们，不愿再交出积蓄。

安置点报上来四十七张床、四十八个人。Franklin提议再腾一张桌子拼床，一个男孩却拉住他，指出父亲在白班名册上用的是教名，到了夜班又被人按绰号登记了一次。屋里的人开始交换名单核对。

救援会上，几个安置点各派了一名代表。他们坚持由Evelyn带着住户的意见进中央会议。中央会议接受了这份推举。Evelyn接替Ed进入领导层。Robert继续主持党务，Franklin掌管公共财政与重建，Evelyn负责政治联络和居民代表工作。三个名字写在同一页上。

Bellandi家族提出快速重建方案。承包商、私人投资与市政资源能够让住房更早恢复，但土地、产权与未来租金也会改变。年轻市长认为不能让居民长期住在帐篷里，Vincent则把商业风险写进看似中立的合同。

Simone陪受灾家庭讨论选择，不能代替他们把等待共同体重建视为天然正确。Vivian提醒，公共卫生已经不允许无限拖延；Franklin则试图提出兼顾临时安置与长期所有权的有限合作。

O'Connor参与物资与失散人员登记，继续成为可信赖的帮手。夜里，Simone把最早的合影从烧坏的相框中取出。重建开始，但没有人能假装回到灾难发生前那个仍然完整的组织。相纸背面还留着一串签名。Evelyn和她按着那串名字，找回了能在明早开火的第一班人。

> **市长：** 如果今天不先给他们屋顶，明年的所有权讨论就没有人在场。
>
> **Franklin：** 所以临时的安排，不能悄悄变成他们永远搬不回来的理由。
>
> **Evelyn：** 我替住户带来了三个问题。先说头一个，今晚谁能回去住？

**收束：** Robert主持党务，Franklin负责社区财政，Evelyn凭安置点的委托接替Ed进入领导三角。明早运送物资的车还缺一笔钱。

### M36 — Who Pays the Bill? / 谁来付账

![安置点外，Simone在车盖上签字，车里堆着毛毯](public/missions/m36.webp)

重建会议散场后，Simone赶到餐馆，夜总会经理和Ed的几个老伙伴还在等她。桌上放着两本薄册，一本记着欠伙计的工钱，一本记着赌场的债。经理问，明早拿不到钱的人该去敲谁的门。

她认得那些签名。一个司机从前替她运过家具，现在车上装满了安置点的毛毯。车主欠着他两周工钱，他没法再白跑一趟。Simone给Franklin打电话，得到的答复是公共账上只够明天的早饭。

她把两本册子一起接了过来，答应先付工钱。Ed过去掌握的赌场、夜总会和街头人手，从这晚起遇事都来找她。她用自己的名字签了第一笔支出，没有动用中央的印章。

天刚亮，车就开进了安置点。一个商户帮着卸完毛毯，问Simone，既然现在她说了算，店里每周交的那笔钱还要不要交。她看见他手里的收条，抬头才发现Evelyn也在看她。

商户把收条摊在车盖上，请她在经手人那一栏签字。纸底垫着复写纸，第一笔很轻，没有印上去。Simone又沿着自己的名字描了一遍。那人掏出一只瘪烟盒，预备把副本收好。

Evelyn划掉物资簿上的“无偿捐赠”，把原始收据夹了进去。她把毛毯分出去，留了一份副本给商户。下次有人来收钱，他总算知道可以找谁当面对账。

> **Evelyn：** 这张单子谁签的？
>
> **Simone：** 我。你要是问谁准我用这笔钱，也是我。
>
> **商户：** 那我那张，你也给签个名吧。

**收束：** Simone仍任行动事务部长。她靠私人关系接手地下网络，没有得到中央的第四个席位。救援用过的收据后来成了商户要求查账的凭据。

### M37 — Rainbow / 彩虹

![不同街区的代表在联合会议上交谈](public/coalition/coalition-hall.webp)

Franklin先请Simone陪他去那些过去很少合作的街区。South Side的拉丁裔组织不愿只在黑人社区受灾时被想起，Uptown的白人工人担心被当作政治宣传里的点缀，原有帮派则怀疑停火会让自己失去保护。

José Mendoza和Walter Freeman提出各自的住房、就业与地方尊严问题。Franklin不要求他们先接受PLP全部纲领，而是寻找能共同承担的具体事务：食物、诊所、运输和受灾家庭的临时工作。

Simone在熟悉的帮派关系中协调停火，却发现个人担保不足以解决旧怨。居民与工人代表要求公开承诺和共同监督，她必须允许过去不敢反驳自己的人参与决定。

口译员刚译完“统一配送”，一位代表就把仓库钥匙收回了口袋。José请他把后半句话讲完。上一回全市统一发货，他们街区排在最后，等到只剩空箱子。这次众人把第一站写在了他家门口。

联合会议持续到深夜。UPF最终以各方独立参与为基础成立，不成为PLP的简单下级。代表们保留不同旗帜、组织名称与政治立场，共同接受的是可以讨论、分担和退出的合作关系。

第二天，第一批跨街区物资抵达Blackwood。一位过去不愿踏入这里的工人坐在食堂里，和另一族裔的居民争论哪条运输路线更省时。Franklin把这种普通合作视为比一次漂亮合影更重要的成果。

Franklin请Redmond支持跨族群的共同诉求。Redmond愿意协助学校和就业议题，却担心刚建立的黑人代表席位被更广泛的联盟稀释。会谈以具体的工资、住房和服务承诺检验彼此，而不是用一句团结消除差别；UPF继续保有自己的纲领和组织基础。

> **Franklin：** 我们不必先成为同一种人，才有资格共同活下去。
>
> **José：** 那这张桌子上，得一直有我们自己的位置。

**收束：** UPF成立，联盟成员保有自主权。Franklin的群众组织能力与Simone的跨街区实践形成情感高点。

### M38 — Judas / 犹大

![Franklin留下的折椅和未收起的餐具](public/storylines/betrayal/coalition-empty-chair.webp)

Franklin准备召开更广泛的社区会议，讨论灾后住房、公共财政和工人合作。Simone见到他时，他正为一些看似琐碎的分歧奔走：谁能代表一栋楼，哪家工会愿意派人，食物是否足够。

O'Connor以安全主管身份参与安排。他仍像过去一样提醒Franklin休息、替大家确认联系情况，镜头不提前揭示完整背叛程序。玩家当时能够看到的，是组织最忙也最依赖他的几天。

Franklin在地方执法与虚构反情报行动相关的事件中遇害。Simone得到消息后赶到，现场已经被不同机构控制，最先公开的说法与幸存者叙述存在重大冲突。她不能通过及时抵达或更强战斗能力改写这一固定悲剧。

她随后面对的不是一个清晰的复仇目标，而是家属、受惊的社区成员和已经准备好会议的代表。有人不敢接受死亡，有人要求立即行动，O'Connor同样表现出震动，并帮助处理事务。

事件之后，Brennan维护官方说法并限制市警材料流转。他批准过的地方情报共享与警务配合需要留下记录，不能以不知道全部计划免除责任；也不能由局长身份反推他预先掌握所有开火细节。O'Connor的确证仍保留至M56。

有人来领回一卷借给Franklin的加长电线，说今晚那场会换个地方照开。Simone蹲下来替他绕线，绕到尽头才发现插头上还系着Franklin写的纸条，提醒散场的人给隔壁留一盏灯。

Simone回到Franklin暂时空下的办公室，看到他没有寄出的便条与未完成的预算。他刚刚使不同的人相信可以共同决定未来，现在所有人都在等她解释下一步。她第一次明白，失去一个人和失去一座建筑不是同一种损失。

> **Simone：** 他明天还答应去见那些居民。
>
> **同伴：** 他们已经到了。都在问，他什么时候过来。

**收束：** Franklin固定死亡。O'Connor责任存在但此时不向玩家证实，最终揭露保留到M56。

### M39 — The Funeral of a Brother / 兄弟的葬礼

![悼念Franklin的会场里，鲜花摆在前排](public/chapters/act-4/mourning-hall.webp)

Franklin的葬礼由许多互不熟悉的人共同筹办。合作社工人带来椅子，教会安排场地，帮派成员想穿着自己的标志参加，UPF代表则担心悼念现场变成新的冲突。

Robert希望葬礼保持组织纪律与政治清晰，Evelyn坚持把发言席的一半留给家属和联盟代表。Simone同时安慰家属、联系各方并阻止旧怨进入仪式，开始承担Franklin过去总能自然完成的协调工作。

O'Connor站在灵柩附近，和其他人一起搬运花圈、照看家属。Simone甚至在疲惫时把一些最需要信任的事务交给他。这些平静而痛苦的互动，会让日后的真相不再只是一份线人档案。

花店送错了一条缎带，把两个街区的名字缝在了一起。两边派来的人在门廊下商量了一阵，索性把两副花架并在一处。抬进门的时候太宽，前排的人起身挪开了两排椅子。

悼词中，不同人记得不同的Franklin。Robert谈组织责任，居民谈每天开门的厨房，工人谈第一次被认真听见，Evelyn念起他留下的最后一张便条，请人替去医院陪床的厨师换个班。共同悲痛没有消除不同政治方向。

仪式结束后，Simone回到仍要营业的食堂。孩子问Franklin是否下星期还会来，她只能认真解释他不会回来。随后她打开值班表，发现明天所有工作仍然需要有人完成。

> **Robert：** 我们不能只在他死去的那一天，承认他做过的事情。
>
> **Simone：** 那明天就把门打开。先别让他们连这里也失去。

**收束：** 个人哀悼与组织责任相连，联盟失去关键协调者，党内路线争论开始失去缓冲。

### M40 — The Wrong Man / 错误的嫌疑人

![一件外套挂在墙边，桌上留下摊开的文件和一只搪瓷杯](public/missions/m40.webp)

Franklin死后，党部里的一次迟到、一段未解释的电话和一笔异常收入，都开始被当作线人证据。Simone收到互相矛盾的举报，过去熟悉的成员也不愿再单独谈话。

一名普通党员被推到怀疑中心。指控来源并不可靠，却因为符合许多人的恐惧而不断扩大。Robert要求核对事实，几名曾跟随Ed的干部则认为程序只会给背叛者时间。

Simone试图找到当事人及其家属，却发现党内已经有人自行采取暴力。等她能够确认更多情况时，错误指控已经导致这名党员遇害。任务不提供让施害被英雄化的空间，也不把受害者写成推动主角成长的一件道具。

家属带来一张洗衣店取衣票。出事那天下午，他替母亲送去一件外套，店员还记得两人为一粒纽扣争了半天。Simone照着收件钟打下的时间重走了一遍路，他根本赶不上指控里那次碰头。

内部会议面对真实犯罪。有人希望用外部镇压解释一切，Robert要求承担责任，Simone也必须审视自己过去是否纵容了以忠诚代替证据的习惯。O'Connor仍在安全体系中，甚至参与汇总混乱报告。

Ellis协助遇害者家属报案，Simone第一次处在需要接受这名熟悉警员追问的位置。他拒绝让受害者的权利因为施害者属于PLP而消失，双方围绕保护与忠诚的早期争论获得新的重量。

结尾，受害者家属不接受一句“组织会处理”的保证。Harrington取得介入机会，PLP的真实刑事问题与政治性追诉开始纠缠。真正的线人并未暴露，恐惧却已经使组织伤害了自己声称保护的人。

> **家属：** 他活着的时候，你们说他有问题。现在你们又说整个时代都有问题。谁来回答他为什么没能回来？

**收束：** 明确党内真实责任。借鉴案件不等于宣判真实历史人物的全部事实，游戏受害者与细节为虚构重组。

### M41 — The Trial / 审判

![庭审日，家属和记者守在法院台阶上](public/storylines/justice/legal-defense.webp)

Harrington宣布对相关党内犯罪和领导责任展开调查。Robert需要同时面对律师、记者与组织成员，无法再像以前那样日常掌握全部党务。对公众而言，真实案件与政治标签已经被放进同一段新闻。

Simone协助整理能够证明事实的记录，却不能销毁不利于组织的证据。Audrey与Robert沿用此前共同工作中逐项核对材料的习惯，直接讨论哪些决定应由领导者承担、哪些不能仅凭职务推定。她强调受害者拥有独立权利，他接受保存不利于组织的记录；多年信任让两人能把争执留在同一张桌上，部分成员却认为这已经是向敌人让步。

书记员把一份证词读成了“亲眼看见”。证人站起来纠正，说自己当时在楼下，只听见楼板响。律师请他再说一遍，直到打字员抽出那张纸，换上新的一页，他才肯坐下。

庭审与听证相关场景中，Harrington不断扩大组织责任的叙事范围，把个体行为、纪律失控与整个政治纲领相连接。律师则要求逐项证明，不能仅凭党内职务推定一切刑事责任。

Robert接连缺席。Evelyn主持公开会议，挨家解释为什么这周领不到补助。散会后，同一批人又到街对面排队。那里停着Simone的车，车窗里递出来的信封上没有党徽。

司法压力延伸到羁押与家属等待。Kincaid掌管的县警体系使律师和家属面对延迟沟通、待遇投诉及记录核对；县警不能决定判决，具体收押安排随案件程序深化，不在这里补定完整司法流程。

任务结束，Robert仍被司法程序缠住，而党部已经形成新的工作习惯。本任务呈现前期追诉与履职危机；V5.0规定的驱逐Ed之后再度被捕及获释，留在M50集中展开。

> **Audrey：** 反对政治迫害，不需要我们假装没有人真的受过伤。
>
> **Robert：** 那就让记录留下来。包括对我们不利的部分。

**收束：** Robert陷入履职危机。Evelyn代表组织出面，Simone越来越能左右哪些项目可以继续。

### M42 — Two Ledgers / 两本账

![租约、支出凭证和两套账目铺满桌面](public/storylines/bellandi/deeds-and-keys.webp)

Evelyn刚向各家合作社宣布延付，房东就送来了收据。房租已经付清，车辆也修好了。她去问会计钱从哪里来，会计把一张空白的账页翻给她看。

Simone带她去看另一套账。夜总会、博彩、毒品交易、帮派分成，Ed留下的生意都在上面。账本后面是这周领到工钱的厨师和司机，其中一半是她们在互助住所就认识的人。

同一天下午，房东的收款人和送药的司机都来敲门。Simone把钱分成两摞，数到最后还差十一块。司机说他能等到周一，可要有人写张欠条，回去好向自己的老板交代。

Evelyn在支出凭单上签了字，却要求下周让住户代表过目。Simone合上账本，提醒她上面还有人的住址。两个人都记得当年在Velvet划掉的那个名字。头一次，Evelyn怀疑她的朋友在拿这件事当借口。

O'Connor继续与Simone共事，帮助处理总部安全和人员联系。他能够谈论Franklin，也能批评某些过激成员，使自己看起来像少数仍然清醒的同志。信任因此继续延长，而非在Franklin死亡后自动中断。

Donnelly与Simone接管的街头团伙形成新的容忍关系，选择性放任部分地下活动。表面稳定的西区同时承受警察与组织成员的压力，旧式私人交易并没有因为生意披上政治语言而改变性质。

结尾，一家曾被帮助的商户因为新的地下利益受到挤压。Simone拿着组织刚刚支付的工资站在门口，意识到账面恢复运转不代表共同体已经恢复。她必须在今后的行动中面对自己实际维持的东西。

> **Simone：** 要我现在把钱退回去吗？
>
> **Evelyn：** 我签过字了。你至少得让我知道，下礼拜谁会来找我要人情。

**收束：** 厨房照常开门。Evelyn在账上签了名，Simone则必须回答那些被她手下找上门的商户。

### M43 — Blood Money / 血钱

![受勒索的店主站在柜台后清点收入](public/chapters/act-4/blood-money.webp)

一位合作社成员退出，理由是家人不愿再被组织的地下活动牵连。Simone起初以为这只是个人失望，走访以后才发现，原来愿意无偿帮忙的商户、工人和志愿者正在持续减少。

她见到一名年轻成员用革命口号为自己的敲诈行为辩护，也见到居民因为害怕报复而拒绝公开投诉。过去解决帮派问题的组织，现在被一些人看作另一支更难说不的力量。

Franklin留下的学校仍在运行，诊所也没有完全关闭，却必须与失去信任的党员重新划清财务和决定边界。Helen坚持患者不因政治立场受到区别对待，Vivian则拒绝把医疗资料交给安全部门审查。

当初帮着卸毛毯的商户又来了。Evelyn翻出安置点的收据副本，把它和商户这星期新拿到的收条并排放在Simone面前。收钱的人说，他替早餐中心办事。两人对过日期，正是厨房补发欠薪的那天。Simone本想说那是Ed留下的规矩，却认出了自己上月刚提拔的经理的签名。Evelyn要求召开听证，也把自己签过的凭单放上桌。

商户把烟盒里的副本展平，沿折痕已经磨出了四个小洞。Simone的签名还在。每逢有人上门收钱，他就拿出这张纸，说自己已经出过一份力。上星期来的人看完，说那是上一笔。

Simone接触的一名受害商户既不敢得罪Simone的手下，也不相信向Donnelly的分局投诉会有用。Ellis坚持调查，党内有人指责他借案件打击运动；Simone必须决定是否承认居民能够向组织之外寻求保护。

夜里，Simone翻看黄金时代的合影，再看眼前空了一半的志愿者名单。她不能靠找出一个叛徒就恢复这些关系，因为许多人离开是由于亲身遭受伤害。以后重建必须包含承认与修复，而不只是重新换一面旗。

一名受地下团伙勒索的黑人商户来到Redmond服务处，带来缴款记录，又担心报警引发报复。Redmond安排法律联系、组织商户作证，并要求Simone解释组织能否约束自身成员。受伤害的居民开始把原本寄予PLP的信任转向市议员，但Redmond也承受借案件打击政治对手的质疑。

> **居民：** 我们不是不相信你们说过的话。是现在进门的人，已经不按那些话做事了。

**收束：** 群众基础的流失具有独立因果，为终章路线规模与Trey回归后的整顿提供基础。

### M44 — Stonewall / 石墙

![夜店门前，两名女性向围拢的人群讲话](public/missions/m44.webp)

Velvet District再次因警方针对性少数群体的骚扰发生冲突。Simone赶到熟悉的街道，发现年轻居民已经不愿只依赖某个有势力的朋友来保护自己，他们希望拥有公开组织与发言权。

Martha Jackson与Sofia Ramírez着手建立独立解放组织。她们感谢早年互助住所的帮助，却不接受成为PLP宣传中的附属故事，也不准备因为黑人解放运动的重要性就把自身诉求无限延后。

Simone被夹在熟悉的两种经验之间：她理解革命组织提供过真实资源，也亲历过党内对跨性别身份的偏见。党内越来越依赖街头势力的处境，使争取平等更容易被指责为分散注意。

任务后半段围绕重新安置失去住所的青年展开。Vivian提供医疗联系，独立组织自己安排生活规则，Simone贡献资金与人脉，却不再占有所有决定。早年Our House的经验因此获得新的政治表达。

安置表上只有一个填亲属的空格。一位姑娘写下同住了三年的女友，值班员却伸手去拿橡皮。Martha按住表格，请姑娘把号码再念一遍，当着她的面拨过去，报了平安。

Martha和Sofia要求公开针对居民的投诉记录，Brennan只愿宣布内部审查。咖啡馆事件之后的纪律整顿承诺，再次与居民亲历的街头警务发生冲突。

Evelyn替她们约好电台，按惯例把自己填在发言人一栏。Sofia把表格转过来问，为什么上次能替她们保密，这一次却不能让她们自己开口。Evelyn拿回笔，改了名字。节目开始时，她在玻璃窗外替两人看着时间。

结尾，一场公开会议同时出现支持、迟疑与反对。Simone没有用一次演讲解决全部问题，但她选择承认这些组织的自主性。这条关系将成为第二共同体讨论妇女与性少数解放的重要基础。

> **Sofia：** 我们不能只在别人需要一张团结照片的时候，才算他们的一部分。
>
> **Simone：** 那就从这里开始，你们自己决定这间屋子怎么开门。

**收束：** 石墙与互助住房经验被虚构迁置；不指定真实历史中的“第一击”归属。

### M45 — Four Dead in North Hill / 北山大学的四名死者

![校园台阶上落下一本书，学生们在草坪上互相搀扶](public/missions/m45.webp)

1970年，战争扩大引发新的校园抗议。Vivian在大学协助医学与反战活动，Simone起初只把这当作妹妹能够自行处理的公共生活，直到广播出现枪击消息，校园电话也难以接通。

她再次穿过序章走过的大学入口。这次没有搬家的行李和录取信，只有被驱散的人群、受伤者与互相呼喊的名字。七年前她希望妹妹能够进来，现在她只想确认妹妹能够安全离开。

Hargrove负责的州国民警卫队行动卷入枪击，州政府用恢复秩序解释介入。Simone帮助医护与学生寻找失散人员，听见不同目击者描述混乱，但不能替调查提前给出每一次开火的细节。

Vivian被找到时仍在协助伤者，拒绝立刻随姐姐离开。姐妹争论片刻，最终共同留下完成转送与家属联系。Simone逐渐理解，保护妹妹不能总是把她从自己的选择中带走。

救护车开走后，Vivian在草地上拾到一本借来的课本，书页里夹着半张课程表。她照着扉页的名字去找人，先在医务室问，再到宿舍问，最后把书交给一个仍在替室友接电话的学生。

Vance的州警参与道路控制和机构联络。学生与医护追问州警何时知道情况恶化、怎样处理伤者通行以及哪些警告没有进入报告；国民警卫队的军事指挥责任仍由Hargrove对应，不能让州警取代其角色。

事件之后，学生、老兵与工人开始共同举行悼念和讨论。Leon来到校园，发现自己经历的战争正在国内以另一种方式影响年轻人。Hargrove面临调查与质疑，但是否受到足够追责仍属于后续政治问题。

> **Simone：** 我来是为了带你回家。
>
> **Vivian：** 我知道。可这里还有些人，暂时没有别人来带他们。
>
> **Vance：** 我需要知道谁签字、谁执行、谁负责。政治人物总是在第三个问题上开始含糊。

**收束：** 校园悲剧与序章形成镜像，主要行动为救援与平民保护；Hargrove的个人立场属于虚构。

### M46 — Free Audrey / 释放奥德丽

![师生在大学教室里筹备声援活动](public/factions/university/interior.webp)

Audrey因一桩存在严重争议的案件受到追诉与逮捕。媒体把她的理论、朋友与公开活动拼成危险形象。Vivian回到两人曾共同参加讨论的校园，发现一位熟悉的老师和长期交往的政治盟友，正在被简化成一张宣传照片。

Simone参加第一次声援会议，发现教授、学生、妇女团体、律师和街区居民各有不同意见。有人希望把案件纳入PLP整体斗争，有人担心独立学者的辩护被党派组织接管。

一名学生把讲义边缘的笔记打成了传单。坐在后排的旁听生读到第三行，指出这段话是自己提的问题，下一段才是Audrey的回答。印刷机停了半小时，两个人一起把那堂课重新对了一遍。

Trey的声援文字经书信联络传出；他支持的是一位长期与自己讨论政治的独立伙伴。Robert把既往司法危机中的批注和材料托律师带到声援会议，要求辩护回应具体指控、保留真实记录。桌上并排放着两位领袖的来信与案卷，他们各自受司法处境限制，仍通过熟悉的笔迹和细致的工作支持朋友。Audrey回信坚持自己的思想和组织边界，声援不变成效忠某位领袖的交换。

Vivian沿大学公开讨论、读书会与志愿工作中建立的师生联系分送材料、安排见面和募款；她能够说明自己为何信任Audrey，也接受同学对案情的追问。Leon帮助老兵组织参加声援，Martha与Sofia连接性少数互助网络，Simone负责社区联络。不同的人分别带来既有关系，合作逐渐形成。

任务结尾，Simone与Vivian读到Audrey的信。她没有要求大家等待自己获释才继续，而是提醒他们，值得争取的制度必须允许批评、不同身份与拒绝服从。医学调查和共同体重建因此继续。

> **Audrey的信：** 如果支持我的代价，是所有人必须说同一种话，那我们争取的自由就已经少了一部分。
>
> **Vivian：** 我认识她在课堂上怎样听人说话，也认识她离开课堂后怎样做事。我们先把案卷一页页读完。

**收束：** Free Audrey形成持续司法运动，不在本任务提前宣布全部案件结果，Audrey始终是独立盟友。

## 第五幕 · 领袖归来

### M47 — Free at Last / 重获自由

![Trey重访社区的公共活动室](public/chapters/act-5/return-to-streets.webp)

Trey获释那天，城市里的画像比真正去接他的人更熟悉他。Simone在等候的人群中看到兴奋、敬畏与疲惫，不少年轻成员只认识狱中象征，从未与他共同工作过。

欢迎活动之后，她带他重新走过New Carthage。原本的早餐中心被毁过，部分服务已经迁址；Franklin的办公室空着，Simone手下的经理掌握更多资金与街头决定。Trey发现自己的名字出现在许多与最初承诺并不一致的事情上。

Trey凭记忆推开一扇门，迎面碰上十几个正午睡的孩子。照看孩子的女人把食指放在嘴边，领他从后门绕出去。昔日开中央会议的那张长桌已经锯矮了两寸，正好够孩子们坐着吃饭。

Evelyn递上两本账。她请Trey先看自己签过字的那几页。Simone带他去见受害商户。一个男人认出了她，隔着门让她先走，自己才肯跟Trey说话。

Trey与Franklin留下的合作者见面，第一次完整听到灾后联盟、合作经济与群众流失的经历。他表现出重新统一的决心，却也发现地方组织已经形成不依赖中央的生活方式。

夜里，两人回到最早党部。Trey问Simone自己错过了多少，她没有用忠诚回答。门外仍有人等待见领袖，屋内他们只能从一张已经无法坐齐的餐桌开始重新认识组织。

> **Trey：** 他们一直在喊我的名字。可你刚才说的那些事，我大部分都不知道。
>
> **Simone：** 那就先听。别急着让大家重新变成你记得的样子。

**收束：** Trey从政治符号回到现实，重新领导尚未立即完成，访华与路线整顿由此获得动机。

### M48 — The Road to Beijing / 北京之路

![代表团在北京的车间听女工介绍车床](public/missions/m48.webp)

Trey接受访问中国的邀请，希望为组织寻找政治联系与不同社会制度的经验。Simone随代表团出行，离开熟悉城市后第一次感到，自己的街头直觉无法自动理解每一种公共生活。

访问行程包括工厂、学校、医疗设施和集体经济组织。正式接待强调建设成果，Simone则不断询问更日常的问题：工人如何分配收入，家庭由谁照顾，医护和居民怎样提出不同意见。

Trey关注反殖民政治与革命共同体的国际联系，代表团其他成员更关心现实资源。相同见闻引发不同理解，Simone逐渐意识到，带回一个制度名称与在New Carthage真正建立它是两回事。

翻译说车间里人人都能提意见。Simone指着车床旁一把焊过两次的高凳，问是谁提议添的。女工笑了，领她去见隔壁班的老师傅。两人为了这把凳子该做多高，到现在还各有一套说法。

一次讨论中，她想起Franklin总要先听居民抱怨的习惯，也想起自己以救急为由绕开合作社账目的做法。访问没有替她提供一套可以原样复制的答案，却扩大了她对生产、公共服务与政治责任的想象。

回程中，Trey准备重新整顿组织，Simone整理的是适合带回社区讨论的问题，而不是替所有居民写好的结论。两人都希望结束犯罪化，却开始显露关于中央权威和地方自治的不同侧重。

> **Simone：** 我们能把看到的东西带回去，但不能把别人的城市直接搬回去。
>
> **Trey：** 至少得证明，我们的未来不只剩下现在这一种选择。

**收束：** 访华保留为1971年历史借鉴，具体见闻与Simone随行为虚构；随后必须进入归国驱逐Ed。

### M49 — The Exile / 放逐

![中央会议桌上，一台盘式录音机正在播放讲话](public/missions/m49.webp)

回国后的首次中央会议上，Evelyn把录音机搬到长桌尽头。Ed从海外寄来的讲话断断续续。录音里响起他熟悉的笑声，连Trey都跟着笑了一下。随即，Ed指责老朋友借重建之名抹去自己的贡献。

Simone被要求说明犯罪化时期的实际后果。她既列出资金救急的情况，也让商户与居民讲述受到的伤害。部分成员不愿在外人面前承认错误，Trey却把停止这条路线当作组织能否重新得到支持的核心。

录音里，Ed要求行动部门保有独立决定权。录音播完，Trey问谁赞成。Simone起身时，有人以为她要替Ed求情。她问的是，今晚要是开除了Ed，明早还会不会有人查她的账。

有人说没听清最后一句。Evelyn把带子倒回去，扬声器里先传来椅脚刮地的刺响，接着又是Ed的声音。这一次她没急着关机器，等到带尾拍打空盘，才请记录员把原话念给全场听。

最终，Trey推动驱逐Ed。部分旧部跟随离开，另一些人为保住职位而与他切割。Simone没有参加庆祝，因为地下产业、居民恐惧和未处理的责任并不会随一份决议消失。

会议散了，Evelyn把两项决议钉在一起。上面是驱逐Ed的表决结果，下面是下周听证的通知。第一批要出席的人里有她自己，也有Simone。

> **Ed（录音）：** 需要我的时候，你们叫它生存。现在不需要了，就把一切都叫成背叛。
>
> **Simone：** 我没有说你没做过贡献。可贡献不能替那些被伤害的人回答。

**收束：** Ed正式被驱逐，不自动复职或死亡。党内独立矛盾被保留，固定顺序承接M50。

### M50 — The Lonely Chairman / 孤独的主席

![探视者在县监狱的等候室里排队](public/factions/county-police/interior.webp)

Ed被驱逐之后，Robert再次因司法案件被捕。对于刚刚试图恢复秩序的组织，这使行政与政治责任重新集中到少数人身上；Trey已经回归，Robert却再次只能从外部看着决定发生。

Simone联系律师和家属，整理前期案件与新一阶段程序的区别。Harrington利用组织真实问题维持压力，辩护方面则要求逐项审查指控，不允许把领导职务自动等同于每一项行为的刑事责任。

送进去的报纸被退回两次，窗口说装订钉不合规定。Simone坐在长椅上，用一枚硬币逐个撬开钉脚。隔壁等候的女人扶着散开的报纸，顺手替她把颠倒的两版换了回来。

监禁期间，Robert保存听证记录、党报与收到的信。他读到组织重新统一的消息，既欣慰，也感到自己原先的行政工作被新的领袖叙事遮蔽。没有人公开宣布不再需要他，但许多决定已经不再等待他。

获释后，Simone带他回总部。他熟悉的档案仍在，桌子却由别人使用，年轻成员对他更像对待一位历史创始人。Trey愿意欢迎他回来，双方却已经不处在最初的关系里。

家属与律师再次面对县警体系中的等待和投诉。Kincaid声称一切依手续办理，Robert却看到日常待遇如何影响一个人维持辩护、家庭联系与尊严的能力；县警的行为不替代检方和法官各自的责任。

Robert没有立即离开。他提出，应把这些年反复发生的危机转为制度改革与公开政治的理由。Simone愿意继续听，这为下一场Two Lines辩论提供了具体的人生重量。

> **Robert：** 我以前总想着，只要回来，就能接着做原来的事。
>
> **Simone：** 事情还在。只是已经没人能完全回到原来的位置。

**收束：** 驱逐Ed之后的被捕及获释固定呈现；Robert由权力受挫走向制度路线提案，而非此时赴好莱坞。

### M51 — Two Lines / 两条路线

![代表大会上，两条路线的支持者面对面辩论](public/chapters/act-5/two-lines.webp)

代表大会召开前，Robert带着选举、公开政治与制度改革方案走访各部门。他希望结束组织只能在地下收入与紧急动员之间选择的处境，也希望用程序限制任何单一领袖对全党方向的控制。

大会前，Redmond向Robert提供选民登记、预算审议和候选人协调材料。他希望Robert加入可以在议会中协商的黑人改革阵线；Robert则要求讨论合作经济和跨群体的联合纲领。两人的一致只到公开政治这一步。Redmond不进入党内投票，会外的合作机会也没有改变Robert方案被否决的结果。

Trey提出革命共同体主义，认为自主生产、互助制度与群众组织才是改变社会的基础。Franklin的合作者、地方居民代表和UPF盟友带来不同意见，支持某条路线不等于愿意交出自身决定权。

Simone在大会中讲述互助住所、Blackwood与地下网络扩张时期的经验。Audrey通过信件或获准的政治联络强调平等与权力监督。讨论不是让主角用一次演讲改变所有人，而是把多年关系和实际后果放回同一张桌。Evelyn追问Robert，选举计划里谁替互助住所投票。她愿意支持把权力交给居民，却不能接受中央替居民挑代表。

一位校车司机要了五分钟，把眼下停驶的两条线路画在黑板上。她请Robert说明换届前谁出油钱，又请Trey说清楚要是邻区拒绝借车，星期一早上孩子们在哪儿集合。

Simone把安置点留下的收据摊开，要求把每一笔向街坊收来的钱都列入审查，包括她签过的。Evelyn同意公开数目，却坚持让交钱的商户自己决定是否留下姓名。两人终于在大会上重提夜班女工当年争得的那一条。

Robert最终被否决，Trey重新确立领导方向。部分成员把结果理解为个人胜负，Robert则努力要求保留正式记录。他承认大会程序的结果，却不声称自己的判断已经因此变错。

会后，Simone陪他收拾材料。Robert没有退出城市，也没有立即推翻共同工作。他只是失去了继续争夺核心方向的意愿，开始思考自己还能以怎样的方式留在这段历史里。

> **Robert：** 你们可以不选择这条路，但请把它写清楚。以后若再需要它，别假装今天没人提过。
>
> **Redmond：** 一个席位开不了所有的门。但如果我们不坐进去，写预算的人连敲门声都听不见。

**收束：** Two Lines路线失败固定。Robert仍留城，未来R4可重新实践部分方案；不恢复旧版“此时离城”的设定。

### M52 — The Silent Founder / 沉默的创始人

![窗边的写作者与街对面的老城区](public/chapters/act-5/local-writer.webp)

Robert辞去主要行政工作后，Simone第一次在白天的普通咖啡馆见到他。他带着一箱旧党报，准备整理档案，身边没有等待签字的报告，也没有一群人要求他立即决定。

两人回最早党部寻找遗漏资料。旧照片里有仍然年轻的Trey、Franklin和Ed，也有一些早已离开的普通成员。Robert不愿把党史只写成领袖名单，要求Simone帮他记下当年负责厨房、车辆和会计的人。

他开始写短文与场景，尝试把争论、饭桌和街头生活转成可以被别人理解的故事。Simone担心这意味着彻底告别，他却说自己只是暂时不想再争论谁应该坐在哪张椅子上。

Simone念了他新写的一页，笑得把咖啡洒在了纸上。Robert问是哪一句。她说那场会里每个人都讲得有头有尾，可她记得楼上一直在练小号，谁说到一半都得停下来等那孩子换气。

社区仍会找Robert帮忙，他也会参加政治教育或法律援助，但不再主动进入中央决策。Trey并未把他当作必须清除的敌人，两人的路线分歧在日常交往中维持着难以言明的距离。

傍晚，Simone送他回在New Carthage的住处。窗内的灯亮起，Robert继续整理材料。这个留下来的决定很安静，却使他能在Trey死亡以后成为仍在场、仍愿意承担责任的人。

> **Simone：** 你准备把谁写成主角？
>
> **Robert：** 先把那些一直没被写进去的人找回来。

**收束：** Robert淡出核心但不退出故事。写作是后期固定归宿的铺垫，前往好莱坞留在E01。

## 第六幕 · 第二共同体

### M53 — The Second Commonwealth / 第二共同体

![第二共同体的街坊在院落里工作](public/chapters/act-6/commonwealth-courtyard.webp)

第二次建设不再以恢复一处Blackwood为全部目标。Trey希望把合作生产、公共医疗、住房与居民议会连接成覆盖多社区的体系，Simone则被要求让这些宏观构想能够在每天的运输、工资和照护中运转。

Franklin留下的UPF网络提供基础，但成员要求明确中央党部与社区代表各自的权限。工人合作社不愿把盈余自动交给中央，诊所要求保护患者资料，互助住房的居民也不接受被当作统一政治实验的一部分。

Simone组织跨区域会议，既需要Trey的威望，也必须承认地方差异。她开始把过去靠个人关系推动的事务交给共同制度，接受有人会公开否决自己的方案。

两个街区合资买了一台冷柜，送货员却不知道该往哪边卸。争到冰块开始滴水，诊所的护士才提醒众人，整条街只有学校食堂有备用电源。当天晚上，两边各派了一个人去学校值班。

Simone接手的地下产业并未消失，部分旧成员希望重新获得组织保护。Trey推动整顿，Simone则坚持把有意重新工作的人与继续伤害居民的人分开对待，不能靠统一驱逐解决所有社会问题。

新共同体的第一次公共预算会议结束时，仍有许多不满，但大多数人知道下一次到哪里争论。Trey看到重新统一的希望，Simone也看到，一切若最终仍需等待最高领袖点头，地方民主就始终不完整。

Redmond提出把部分培训、学校供餐或诊所合作纳入依法审议的公共项目，要求公开账目、非党派服务和居民申诉渠道。Simone接受居民监督的必要，也担心资金审查变成对政治意见的控制。双方就一项范围有限的合作继续谈判，第二共同体的居民议会与合作所有权没有因此自动交给市政府。

> **居民代表：** 如果我们只能决定小事，那就别叫我们议会。
>
> **Simone：** 那就把哪些是小事也拿出来讨论。

**收束：** 第二共同体建立，建设成果与中央权威的张力并存，不将组织统一自动等同民主完成。

### M54 — All Power to All People / 一切权力归于全体人民

![居民大会上，妇女举手要求发言](public/storylines/revolution/residents-assembly.webp)

Trey公开支持与妇女解放及同性恋解放运动建立合作，讲话让党内许多长期被忽视的人第一次获得明确的政治支持。Simone听见自己的身份不再只被当作需要私人包容的问题。

讲话准备与后续讨论沿着Trey和Audrey多年的思想交流展开。她通过书信或获准的联络渠道直接追问：妇女与性少数能否决定资源、提出投诉，甚至反对主席？Trey熟悉她的追问，没有把它当成对私人忠诚的考验。他同意将这些分歧进入公开讨论，关系的亲近也因此转化为必须面对的政治责任。

真正的困难在讲话之后出现。妇女要求照护劳动计入公共安排，性少数成员要求住房和安全规则不受偏见影响，地方代表要求投诉机制不能由被投诉的人自己掌管。

后排传来一阵婴儿哭声，主持人照例请母亲把孩子抱到外面。她站起来，把发言稿递给主持人，请他先出去替自己抱十分钟。会场静了一阵，前排终于有人腾出地方，把婴儿车推了进来。

部分老党员声称这些争论会分散阶级与种族斗争，Audrey及独立运动组织指出，劳动、身体与公共权力本来就存在于同一社会。Martha和Sofia愿意合作，却拒绝为一张进步合影放弃组织自主。

Evelyn展开当年的会议纪要。Robert签名旁边那句“下次再议”已经褪色。她把女工轮班表和互助住所自己选出的代表名单交给主席台。Martha要求把妇女组织和性少数团体的表决分开记录，免得一句全票通过，又把谁有资格投票的问题盖过去。

Simone主持具体规则讨论。她不要求所有人必须认同自己的经历，而是要求公共制度不再把某些人的生活排除在权利之外。Robert提供过往会议记录，提醒大家一项制度如何被执行，比它写得多漂亮更重要。

任务以一场并不完全愉快的共同会议结束。有人离席，有人留下修改文字，Trey也面对自己支持的平等要求可能约束领袖权力这一事实。Simone获得更广泛承认，同时需要接受同样的监督。

> **Simone：** 我不是来请求大家把我当一个例外。我们得决定，规则究竟保护哪些人。
>
> **Audrey：** 你支持她们说话，也要让她们的话能够改变决定。
>
> **Evelyn：** 我等了这么多年才坐到这儿。现在我得问，她们的椅子呢？

**收束：** 将1970年公开信的主题延后融入第二共同体；制度推进不意味着偏见在一次任务中全部消失。

### M55 — The Human Files / 人体档案

![诊所里，调查人员整理证词和病历](public/chapters/act-6/human-files.webp)

Vivian与举报人Peter Whitman、记者Jane Harlow重新拼合多年材料。Blackwood毁掉的文件不能全部找回，他们因此更多依靠幸存患者、研究记录的交叉印证与公共卫生系统内部证词。

公开之前，Vivian先向Isaiah解释他们已经能够证明什么。Isaiah最痛苦的并不只是疾病，而是自己一直感谢的“照顾”可能建立在信息被隐瞒与治疗被剥夺之上。他要求亲自决定何时、以怎样方式说出经历。

Isaiah在稿子上圈出一个词。病历上写他多年“拒绝治疗”，他让Vivian把这四个字念了两遍，才说自己每回都按时上了车。Jane抽出打字纸，问他愿不愿意把这句话原样留下。

Caldwell试图以科研价值、时代条件和行政程序削弱指控，Voss、Bradford及长期执行人员的不同角色也进入调查。材料呈现的是持续制度性伤害，而非一名秘密医生单独完成的全部罪行。

Jane发布报道，公开讨论迅速扩大。大学、公共卫生机构和政府必须回应，Simone通过政治关系支持受害者，却不能替Vivian选择公布时间或删去不利于自身盟友的信息。

听证与后续追责尚不会在一天内结束，患者治疗却已经不能继续等待。Vivian与Helen共同提出医疗独立、知情同意和隐私保障，把揭露过去与建立未来制度联系起来。姐妹终于以不同道路参与同一个社会改变。

医学调查公开后，Redmond倡议公共听证，要求说明市属机构是否参与转介和合作，并支持Vivian、举报人与记者独立提供证据。他不能指挥联邦医学机构，也不能把受害者代言变成自己的政治独占。Vivian要求受害者先决定自己的经历怎样公开，议员必须接受这个界限。

> **Isaiah：** 这一次，你们问我的时候，我想先知道答案会被拿去做什么。
>
> **Vivian：** 这一次，你有权不答应。

**收束：** 医学真相在1972年公开。不是主动感染实验；Caldwell责任为综合虚构，Black Winter只涉及游戏后期掩盖线。

### M56 — The Informant / 告密者

![夜色中，Simone和同伴在窗前核对档案](public/chapters/act-6/winter-records.webp)

医学调查与反情报资料公开之后，一些过去无法解释的文件开始能够互相印证。Simone最初不愿相信其中涉及O'Connor：他的名字与太多曾经真正帮助过大家的事情连在一起。

她与Vivian、Audrey及可信的法律工作者核对材料，区分真实证据、传闻与仍无法确认的部分。M40的惨剧使她拒绝再次用集体恐惧代替证明，调查不能以另一场错误指控结束。

Mitchell的联络关系、O'Connor的线人身份与Franklin案件的关联逐渐得到确认。旧事件被重新观看：M06异常顺利的获释、安全名单的周密、葬礼上的陪伴，以及司法危机期间仍然维持的私人信任。

一份报告把修理厂的后门叫作“小礼堂”。Simone记得那是门轴坏了以后，O'Connor嫌开门声像教堂风琴，随口起的绰号。她把这一页折了个角，继续往下找能核实日期的签收记录。

Simone去看Franklin留下的办公室，没有立即召集全党宣布一个替所有失败负责的叛徒。她承认O'Connor造成的伤害，也知道群众流失、内部犯罪与权力争斗有许多其他责任人。

任务最后，她与O'Connor约定见面，没有预先决定结局。多年以前屋顶上那句替她看门的承诺终于改变含义，而她即将面对的仍然是一个熟悉的人，不是一张已经抽去共同记忆的敌人照片。

> **Simone：** 我现在知道你做过什么。可我还得弄清楚，哪些是我真的知道，哪些只是我终于愿意相信。

**收束：** M56首次实证揭穿线人身份。历史原型曝光过程与游戏时间均经改编，不把猜疑本身当作证据。

### M57 — The Price of Betrayal / 背叛的代价

![两把椅子之间摆着卷宗和证物](public/storylines/betrayal/evidence-between-friends.webp)

Simone与O'Connor在一处曾共同修整过的旧场所见面。没有激昂的集会，周围还留着他们为互助住所找过的家具。他先谈别人的近况，像任何一次多年伙伴的重逢。

证据摆出来后，O'Connor承认与FBI的关系，也试图解释个人犯罪、压力、金钱与逐步无法退出的处境。他不必被写成从未有过感情的人，但他的恐惧不能抵消Franklin与其他受害者承担的后果。

Simone问的不是只有“你为什么背叛”，还包括哪些资料能够公开、还有谁可能受到伤害，以及他是否愿意承担可核验的责任。两人最艰难的部分，是必须承认某些共同经历曾真实存在，同时也真实地被利用。

Simone把那一页推过去，指着“小礼堂”三个字。O'Connor下意识地接了半句当年的笑话，随即住口。街上有人拉开了铁卷门，两个人隔着桌子，听它一路响到头。

本任务保留四种命运方向：合作出庭、接受司法调查、离开城市，或拒绝合作并彻底决裂。具体程序与最终选定仍待剧本确定，不能在本次扩写中把其中一种偷偷设为正史。

无论采取哪一方向，Simone都无法用惩罚或宽恕使Franklin回来。她最后收回的是让O'Connor继续替自己定义过去的权力。任务可以结束在一次没有握手的告别，而不需要以Boss战给予虚假补偿。

> **O'Connor：** 不是所有时候，我都只是在替他们做事。
>
> **Simone：** 我知道。那不会让剩下的事情变轻。

**收束：** 证据、责任与私人感情分别收束。O'Connor最终命运保持可变，组织矛盾不因对峙自动解决。

### M58 — Black Winter / 黑色寒冬

![新闻编辑部逐份查验公开档案](public/storylines/black-winter/public-archive.webp)

独立记者、Vivian、Audrey与Simone掌握的资料进入同一轮公开讨论。过去分散的司法干预、渗透、诋毁、医疗调查阻挠与Blackwood行动，被证明在游戏中与Black Winter存在不同程度关联。 Vivian与Audrey沿既有大学联系寻找能够独立讨论材料的师生和公开空间；Audrey协助解释制度问题，医学证据与专业结论仍由Vivian、Peter和Jane各自负责。

Harrod的联邦支持、Hale的地方协调、Mitchell的联络以及部分地方司法和医学机构的合作逐渐显形。但文件也显示这些参与者各有利益，并非人人知道全貌，更不存在所有国家部门都直接听命于Hale的单一命令链。

Evelyn在文件中找到了那张募捐名单。最早的监控记录早于警察局遇袭案，要求扩大行动的批注却紧跟在Ed出逃古巴的通报后面。联邦方面借追查Ed推动了Blackwood轰炸。Simone坚持把自己参与袭击的证词一并交给记者。至于最后是谁签了授权书，卷宗里仍缺一页。

Bellandi家族内部受到冲击。年轻市长需要回应地方合作与联邦行动之间的关系，Elizabeth希望维护仍可争取的改革通路，强硬成员则担心公开材料影响财产与政治地位。

Simone拒绝只公布有利于组织的材料。Audrey提醒，若要批判国家滥用公共权力，革命组织同样不能把自己的真实犯罪藏在宏大叙事后面。公开因此既削弱外部对手，也迫使幸存者重新面对自身责任。

报纸付印前，排字工发现两份声明用了同一处错别字，连断行都一模一样。一份署名来自家长，另一份声称出自码头。Jane把两张清样并排放进版面，在下面标出各自收到的日期。

Ellis提交自己亲历的警务记录，也承认早年的虚假报告。Donnelly的账目、居民投诉与统一口径的文件彼此印证；Brennan试图把问题归给下属，县警押送和接触记录则使Kincaid的解释受到检验。

Vance保存的完整文件暴露了部分所谓技术措施中的政治判断，同时也指向他自己的选择。基层证词并不能证明全部阴谋，各机构的批准、执行、掩盖和拒绝合作需要分别核对。作证者也必须承担自己行为的后果。

Trey把曝光视为群众政治的新机会，准备推动更大范围的行动。Hale的最终命运尚未确定，整个体系也不会因为一名执行者受到调查而消失。城市在希望与恐惧中接近最后危机。

Black Winter调查波及政治关系时，Redmond支持保存市政合作、投诉和项目经费记录，也被要求公开曾帮助其青年计划的商界捐助者。调查并不预设这些捐助者参与阴谋；真正的考验是他是否允许外界审查对自己有利的关系，并在证据伤及盟友时继续支持调查。

> **Audrey：** 真相若只准伤害我们的敌人，它就又变成了一种权力。
>
> **Trey：** 那就让所有人看见。然后决定，这座城市还愿意接受什么。
>
> **Ellis：** 我以前觉得，只要站在这里的人换成我，事情就会不一样。后来我发现，我也签过那些报告。

**收束：** 阴谋公开并非一切问题的终结。总统知情程度和军事授权仍待定，不能用档案空白补造固定结论。

## 第七幕 · 最后的革命

## 分支结构

M59 → M60 → M61 → M62 → M63 → 五条互斥路线之一 → M64 → E01及相应个人尾声 → E08。

### M59 — Death of a Panther / 黑豹之死

![雨夜的街边，一副眼镜落在路沿下](public/missions/m59.webp)

第二共同体刚开始讨论下一阶段扩展，Trey却在一起与街头犯罪势力有关的事件中被杀。消息来得突兀，没有与其政治地位相称的最后演讲，也没有让所有人预先准备告别的宏大决战。

Simone得到通知后赶到，首先看见的是熟悉的城市日常被突然隔开。她追问发生了什么，只能得到尚不完整的证词与警方说法。没有人能够给出足以解释全部经过的答案，她也拒绝在此刻用一个熟悉敌人的名字填满空白。

路沿下躺着一副眼镜，雨水漫过一边镜片。一个男人坚持说自己见过戴眼镜的人，旁边的女人却说眼镜是救护员弯腰时掉的。Simone请两人分开留下姓名，没把任何一种说法交给等在外面的记者。

过去被驱逐、离党或与Trey争论过的人同样受到震动。Simone接手的地下网络、贫困、利益竞争和暴力循环仍在城市中存在，Trey最终死在自己始终试图改变的社会里。

Robert来到党部时没有立刻发号施令。他先确认家属、党员和仍在工作的公共设施状况，与Simone一起面对不断赶来的成员。组织短暂忘记了路线分歧，却已经失去能够超越这些分歧的共同象征。

夜里，Simone独自收起尚未使用的会议材料。Franklin死后他们至少还能等待Trey回来，这一次没有同样的等待。领袖之死带来最后团结，也把继承危机变成无法再推迟的现实。

> **Simone：** 上一次，我们还在说等他回来。
>
> **Robert：** 我知道。

**收束：** Trey固定死亡，时间提前至1972年。其悲剧与Franklin的政治谋杀线拥有不同意义。

### M60 — The People's Funeral / 人民的葬礼

![送葬的队伍撑着伞，沿街缓缓前行](public/missions/m60.webp)

Trey的葬礼汇聚了曾共同建设城市的人。规模随此前群众基础而变化：可能是党内与亲友勉强维持的一次悼念，也可能是工人、居民、学生、医护、老兵与各族裔组织共同参加的全城事件。

Simone走过人群，认出已经退出组织的志愿者、重新成为商贩的旧成员与仍在维持诊所的医生。他们对PLP的判断未必相同，却各自保留一段与Trey有关的人生。

队伍经过早餐中心时，门口的人把围裙解下来搭在手臂上。走在最前面的孩子不认得灵车，只认得照片上的那个人，问今天还开不开饭。有人把卷帘门往上推了一截，叫他从侧门进去。

Robert在仪式上不把自己塑造成新精神领袖。他谈Trey的贡献，也承认没有任何一个人能够独自代表所有居民的未来。Ed可以从海外来信表达哀悼，但不因此重新获得党内职务。

仪式后的实际事务开始显现：谁回应媒体、谁签下一份工资、谁保证下一场地方会议继续进行。Simone能协调很多部门，却不拥有所有党员共同承认的最高领导资格。

Evelyn带来早餐中心的老照片。主持人问要不要念出正面几个人的名字。她翻到背面，递给他一张长得多的名单。

最后，几位幸存干部请Robert留下讨论。他本可以回到档案和写作中，却看到Trey的椅子再次空下，身边也已没有Franklin与Ed那样完整的四方结构。葬礼结束，责任却没有随人群一起散去。

> **Robert：** 我们今天聚在这里，不是因为过去没有分歧，是因为有些事情仍然值得共同承担。

**收束：** 全党最后一次情感团结，为M61正式邀请Robert第二次接管铺垫，不自动指定Simone继位。

### M61 — The Last Chairman / 最后的主席

![交接时的名册、账本与待签文件](public/storylines/justice/handover-ledger.webp)

葬礼后，中央委员会与Simone邀请Robert临时接掌最后领导权。他首先拒绝把这当作Two Lines的翻案机会：自己的政治立场没有变化，但组织此刻最需要的不是又一场胜负清算。

Evelyn把各安置点与合作社的来信交给Robert。她请他主持这场会议，也请他把需要分别征询居民的事项留在议程上。

会上，各方说明最紧迫的问题。地方分部担心失去自治，行动成员要求回应Trey之死，合作社需要清楚的资源安排，UPF则要求它不被一场党内继承程序吞并。

Audrey以独立盟友身份直接参加协商，和Robert重新谈起他们在司法危机中坚持的事实与责任。她支持这位长期合作者承担协调，却要求大学、社区和其他盟友保有自己的声音。Robert接受她把支持写成可以公开讨论的条件；这场熟人之间的坦率交谈，给最后整合留下了一点超出领袖威望的信任。

Robert接受职务，提出恢复行政协调、保护居民并为谈判保留空间。他不会拥有Trey同样的精神权威，因此每项安排都必须说明依据，而不能只引用逝者的话压住不同意见。

秘书拿来一枚旧印章，印泥已经干透。Robert借了支钢笔，在三份急件上逐一签名，又把自己的办公时间写在门背后。门外等候的第一位来客是个催了两个月货款的面包师。

Simone成为他的主要行动与建设伙伴。两人分担过去需要许多人完成的工作，重新联系党员、法律援助与社区机构。Robert让她把反对意见一并带回，而不是只报告可以让会议安心的消息。

夜里，Robert回到自己已经很久没有使用的桌前，把写作稿件放进抽屉。并非他重新相信一切都能成功，而是终于不再把承担责任理解为证明自己曾经正确。最后的主席开始工作。

> **Robert：** 我不会变成Trey，也不准备要求你们假装我可以。
>
> **Simone：** 我们请你回来，是因为你知道这张桌子原来是怎么摆起来的。

**收束：** Robert第二次接管完成，不替换Trey的精神象征地位，也不废除此前路线决议。

### M62 — The Second Bonus March / 第二次补偿金进军

![清场后空旷的营地和遗下的生活用品](public/storylines/veterans/cleared-camp.webp)

Leon领导的老兵互助发展为公开运动。越来越多退伍军人与家属聚集在Veterans' Flats，要求住房、就业、医疗和应有待遇，也要求战争不再不断制造下一批被遗忘的人。

帐篷城市靠多年社会网络维持。合作社送来食物，医护安排照护，工人帮助基础设施，学生和居民组织处理信息。Simone看到早期修理厂的约定已经扩展成由老兵自己推动的社会力量。

公开游行中，部分老兵交还军功勋章。Leon拒绝用单一政治语言代表所有人：有人仍然珍视军人身份，有人反对战争，有人只希望政府履行承诺。这种差异没有取消共同要求。

联邦与地方当局决定清除营地。Simone与Robert尝试争取谈判和居民保护，最终驱逐仍然发生。任务以寻找失散家庭、转移伤者和维持互助联系为主要叙事，不把人群痛苦简化成革命自动获利的背景。

Kincaid发现营地中也有本县退伍军人，难以继续把他们都称为外来煽动者，仍然支持清场。Vance参与州级警务增援；县警、州警、NCPD与州武装的各自行动和责任分开呈现，不能据此补定尚未确定的联邦授权。

一顶帐篷被拖走后，泥地里露出十几封压在木板下的回信。Leon把糊在一起的信封分开，照着还能辨认的姓氏喊人。没人应声的那几封，他摊在汽车的挡风玻璃下慢慢晾干。

Leon站在被清空的营地边缘，发现事件已经超出老兵团体自身。Trey葬礼留下的团结、Black Winter曝光的愤怒与多年的城市矛盾同时汇合，Robert和Simone面对最后一次全城政治机会。

Redmond帮助Leon联系供水、医疗和市政沟通渠道，但要求营地保留对全体公众清楚的负责人和诉求。清场发生时，这些程序没有保护所有老兵。他必须解释协调为何失效，并在公开谴责过度使用武力与保住议会支持之间作出选择；Leon的抗议领导权仍属于老兵组织。

> **Leon：** 他们说我们该回家，可我们就是因为没有地方可回，才来到这里。
>
> **Kincaid：** 他们在城里替自己鼓掌。等他们回到这里，还是得敲我的门。

**收束：** 营地清除引爆终章危机。1932与1971运动经验融合为游戏1972年事件，不混淆真实年代。

### M63 — All Power / 一切权力

![紧急会议前，代表们穿过临时营地](public/chapters/act-7/last-gathering.webp)

紧急代表会议在城市局势仍不断变化时召开。Robert主持，Simone把各街区实际能够承担的物资、人员与公共服务情况摆在桌上，Leon说明老兵团体的诉求，UPF成员坚持自身组织有权独立决定参与程度。

会议没有一个能够让所有人立即同意的终极答案。有人希望继续挑战政府，有人只想保护已有共同体，工会要求经济保障，也有人认为应通过选举与谈判进入市政治理。

会场一直给外地代表留着一部电话。每次铃响，记录员就把墙上一张纸条翻面，改写还能来开会的人数。最后一通电话里，听筒那头挤着好几个声音，要求先把各项决定会牵连到谁念给他们听。

此前的关系决定什么方案仍然可行。群众基础薄弱的组织可能只能面对大规模追诉；联盟尚强时能够推动全城运动；经济与自治成熟时可以维持共同体；制度通路存在时可能进入联合政府；更严重的治理危机则可能形成临时人民政权。

Robert不会因获得最高职务就把所有人强行带上自己最偏好的路线。Simone也不能用个人勇敢代替资源和共同授权。五条路线是多年积累的不同政治高点，不是在此刻点击一个按钮就凭空生成的胜利等级。

任务在代表们分别带着决定返回各自社区时分流。无论未来采取哪种路径，统一PLP都会在M64结束，但眼前每一个人仍必须认真对待正在发生的事，因为留下的生活与制度不会完全相同。

Redmond代表一部分选民、社区服务组织与黑人商户参加最后的政治协商。他的支持取决于具体路线：共同纲领、预算、授权和居民权利都需要逐项谈判。选举联盟、自治共同体与临时政权不是同一份协议，玩家不能用一段承诺同时取得他在五条互斥路线中的支持。

> **Robert：** 今晚我们能决定共同做什么，不能决定别人从此不再拥有自己的要求。
>
> **Simone：** 那就把真正能做到的事情，一项一项说清楚。

**收束：** 分流入口：M59—M63共用，B01—B21分属五条互斥路线，完成对应路线后汇入M64。

## R1 — The Purge / 大清洗

群众基础薄弱，司法追诉与反情报行动击穿组织。Robert 与 Simone 只能寻找幸存者，见证核心网络瓦解。

### B01 — The Final Indictment / 最后的起诉

![联邦办公楼前聚集的记者与行人](public/factions/federal/exterior.webp)

Harrington公布针对领导层的大规模指控。新闻把不同年代的事件并排呈现，已经退出组织的人也开始受到询问。Robert试图建立统一法律应对，却发现愿意出面作证的居民比黄金时代少得多。

Simone逐一走访过去的伙伴，有人因组织真实伤害拒绝帮忙，也有人仍愿意证明自己亲眼见到的服务。她不能要求居民因为过去受过帮助，就替所有党员承担同样风险。

律师区分可以回应的刑事事实与过度扩张的政治指控。Robert要求保存真实记录，部分成员却希望先保住组织名誉。内部信任的不足使一个本应合作完成的辩护不断受到阻碍。

律师把一叠证物照递给Simone。第一张拍的是募款晚会，第二张裁去了舞台和乐队，只剩她在门口收钱的手。她从旧报上找到当晚的广告，又给那支乐队的领班拨了电话。

最后一场小型公开声援没有填满场地。Simone认出仍在场的老邻居，也认出许多曾经熟悉的空位。终章没有形成广泛群众动员，只能在追诉不断推进时尽量保全具体的人。

> **Robert：** 我们不能再替他们决定该冒什么风险。能请他们做的，是说出自己真的知道的事。

**收束：** R1开启。司法追诉与群众基础薄弱相互作用，进入组织网络被进一步瓦解的B02。

### B02 — End of the Party / 党的终结

![关门停业的商铺和街区办公室](public/chapters/act-7/route-purge.webp)

党部与地方联系相继中断，资金、工作场地和公开活动受到限制。Hale的反情报网络利用组织已经存在的裂缝，使各部门更加难以确认彼此是否仍然能够合作。

Simone奔走于关闭的商铺、空置的会议室与律师办公室。曾经依靠私人忠诚连接的工作，现在因为恐惧和资源耗尽无法继续。有人以为只要她带来一个明确命令，一切就能恢复。

最后一家印刷铺已经上锁，卷帘门下还塞着一捆没人取的党报。Simone剪开捆绳，翻到末版。印在上面的七个求助号码，她刚刚挨个打过，只有一个还接得通。

Robert想保住最基本的行政协调，却不得不承认中央无法再保障地方成员。独立诊所和合作社要求与党部划清责任，以免所有服务一同停摆，Simone选择听取这些要求。

冲突与逮捕使组织进一步瓦解，具体幸存者安排随既有剧情而变。任务不以Hale亲自击败主角作为终点，而以日常联系网络不断停止回应，让玩家经历一个政党如何失去继续存在的能力。

> **Simone：** 昨天这里还有人在接电话。
>
> **同伴：** 他等了整晚。后来他说，家里也有人在等他。

**收束：** R1组织核心被摧毁，部分非党派服务可能保留，进入寻找幸存者的B03。

### B03 — The Survivors / 幸存的人们

![街坊们在依旧开张的店铺前停留](public/chapters/epilogue/surviving-streets.webp)

公开行动已经失败，Robert与Simone仍在寻找没有消息的成员。名单上有人被捕、有人离城，也有人主动切断关系。她不能把每一个沉默都理解为背叛。

两人分头联系家属和律师，把能够确认的情况写清楚，不用传闻替空白填上死亡。旧成员见到他们时有感谢，也有愤怒，觉得组织要求人们承担的代价远远超过当初承诺。

Simone来到一处由普通居民继续维持的食堂，发现服务并未等待党中央恢复。她原本想把它作为重建起点，住户却要求先让孩子明天还能吃饭，而不是立即再悬起党旗。

柜台后面贴着一张剪下来的报纸末版。六个电话号码被人用墨水涂黑，剩下那一个正是食堂的。电话铃一响，洗盘子的人就擦干手来接，问对方是找人，还是今晚没地方睡。

Robert最终承认没有足够力量恢复统一组织。他们把人员安置与法律援助转交给仍可信的联系网络，准备面对M64。这里的幸存并不等同政治成功，但也不应被抹成毫无意义。

> **Robert：** 这不是我们能重新召集多少人的问题了。先让已经找到的人有地方去。

**收束：** R1停留在地方政治组织高点，汇入M64；Robert与Simone存活，具体法律处境由尾声处理。

## R2 — The Broken Rainbow / 破碎的彩虹

Franklin 留下的联盟促成全城动员。紧急措施与利益分歧使工会、学生和社区逐步退出，政府重获治理主动权。

### B04 — One Last March / 最后一次进军

![营地厨房外，志愿者和老兵等候开饭](public/storylines/veterans/camp-kitchen.webp)

Robert与Leon共同发起最后一次全城游行。Franklin留下的彩虹网络仍能调动工会、学生、居民和老兵，Simone把各地不同的要求整理在共同活动之中。

出发前，Leon发觉队伍开头已经走出了两个街口，坐轮椅的老兵还堵在厨房门前。他让前面的人停下来，把第一面横幅送到队尾。队伍重新上路时，打头的人跟着轮椅的速度走。

人群里没有统一的未来想象。有人要求惩罚Black Winter责任者，有人要恢复福利，有人希望扩大共同体，也有人只反对营地清除。Robert允许这些诉求并列，暂时维持合作。

Simone在行进中遇到过去曾经帮助的不同人物。他们不一定仍信任PLP，却愿意为特定的公共要求站出来。这使运动具有城市规模，也使它不能由党部独占解释。

游行达到巨大声势，地方政府正常运转受到压力。Leon第一次看见老兵诉求进入更广泛的社会联盟，但同样担心老兵家庭的实际需要被宏大的革命语言淹没。

> **Leon：** 他们能和我们走一条街，不代表我们已经在去同一个地方。

**收束：** R2高点形成，下一任务进入紧急措施与目标分歧。

### B05 — A City Divided / 分裂的城市

![州警在城区地图前部署宵禁](public/factions/state-police/interior.webp)

州政府以恢复秩序为由实施紧急措施，宵禁与限制使工人上班、居民就医和组织开会都变得困难。Hargrove的州武装进入更多公共空间，城市生活被不同规则切割。

Simone在各街区听到联盟成员的压力。工会担心成员收入，学生组织害怕持续伤亡，老兵家庭需要稳定住处，地方居民则不愿让自己的街区再次变成Blackwood。

宵禁令贴到车站时，最后一班电车已经走了。夜班护士把自己的工作证递给巡警，巡警指给她看通行证上空着的市府印章。值班室就在马路对面，她却只能隔着街给同事打电话。

Robert主张共同谈判并维持基本诉求，部分党员认为这会背离Trey遗产。Hale及州级政治力量利用各方分歧，但分歧本身并非全部由外部制造。

Vance执行州级警务措施，与市警就增援和现场指挥发生争执。行政措辞没有消除不同群体受到的实际压力，联盟成员也因此重新评估继续行动的代价。

一场紧急联席会议没有通过统一方案。曾经共同高呼口号的人开始分别计算自己无法再承担的代价，Simone发现个人感情可以让他们继续坐一会儿，却不能消除现实利益差异。

> **工会代表：** 我们答应一起争取，并没有答应让所有人一直没有工资。

**收束：** 联盟目标与危机承受能力分化，为B06退出与解体提供具体原因。

### B06 — The Broken Coalition / 联盟破裂

![联盟散场后，各支队伍从街口分开](public/chapters/act-7/route-rainbow.webp)

第一批组织宣布接受有限协议，随后更多团体暂时停止参与全城行动。每一次退出都有自己的说明：保障成员安全、保留医疗、恢复工资或避免失去住房。

Simone拜访这些代表，不再像年轻时处理帮派一样要求他们证明忠诚。她争取保存仍能共同完成的工作，也必须接受UPF从来不是PLP可以命令的下属。

护士代表把刚盖好章的通行证摆在Simone面前。一共三十张，条件是医院的人今晚复工。她说自己原打算在会上投反对票，直到凌晨接到电话，得知换班的同事已经连着站了十六个钟头。

Robert试图保留联席协调，党内却把联盟缩小视为其领导不力。不同分部开始自行接触地方机构，统一运动失去公开主导权，政府重新掌握城市治理主动。

最后一次联盟会议上，Franklin当年留下的位置无人真正取代。Simone整理各方同意继续维持的互助联系，知道彩虹没有作为一个完整政治体留下，但其中的人还将生活在同一座城市。

> **Simone：** 如果你们要走，至少把以后还能一起做的事情留下。

**收束：** R2以联盟解体结束，全城群众运动是最高点；进入M64处理PLP统一组织的覆灭。

## R3 — The Last Commune / 最后的公社

共同体拥有独立互助经济。外部限制与内部财政争议使中央组织失去统合能力；部分合作社、诊所和居民委员会独立存续。

### B07 — The People's Council / 人民议会

![各社区代表参加人民议会](public/coalition/delegates.webp)

多个社区已经拥有合作生产、住房、医疗与居民议会，危机到来时不必完全依赖中央党部。Robert召集共同代表会议，希望在Trey死后把这种能力转为能够持续协作的制度。

代表首先争论自己的授权：是替党员发言，还是替包括非党员的整个社区发言？Simone支持把居民与工人的实际参与写清楚，也因此面对部分干部担忧失去组织控制。

两名代表拿着同一栋公寓的委托书，一个由房主推选，一个由租户推选。主持人只预备了一把椅子。Simone从过道里又拖来一把，请他们先把两份委托书都念完，再议这一票怎么算。

共同基金、生产交换和公共服务获得初步安排，但各地对盈余、债务与风险的看法不同。富有的合作社不愿无限承担亏损，受灾街区则认为互助不能在最需要时变成普通商业交换。

会议通过临时规则，让共同体继续运行。Simone离开时看见代表们已经开始直接联系，欣慰的同时也意识到，他们正建立一种可以不再经过PLP中央的合作方式。

> **居民代表：** 我们选你来，是让你替我们把事情说清楚，不是替党部把结果带回来。

**收束：** R3进入自治共同体高点，地方民主与统一政党的关系成为核心矛盾。

### B08 — Two Cities / 两座城市

![市中心的金融街与远处的住宅区](public/missions/b08.webp)

共同体与传统城市经济并存，产生新的边界问题。合作运输需要经过旧港口体系，诊所仍依赖外部药品，公共住房则受到土地、银行和州级行政决定影响。

地产资本和Bellandi家族强硬派担心自主经济削弱传统收益与选民联系，试图通过合同、审批与收购重获主动。年轻市长及其他家族成员仍可能寻求有限合作，不能把整个家族合并成一个敌对意志。

合作社的货车坏在商业区。修车行肯收他们开的工时券，卖零件的批发商却只收现金。Simone在柜台旁打了三个电话，最后借到一笔钱，利息恰好抵掉司机这一趟的工钱。

Simone在不同制度之间谈判，发现所谓独立并不意味着无需交换。共同体代表也有不同需求：有人愿意接受外部投资，有人担心所有权被改变，工人更关心工资是否会按时到手。

任务结尾，一项暂时协议让部分公共服务继续，却让另一处社区认为自己承担了不公平代价。两座城市并非被一条街简单分开，它们的资源、居民与利益始终相互嵌入。

> **Simone：** 我们可以拒绝某一种合同，不能假装所有东西都已经能自己生产。

**收束：** 自治经济受到外部限制，同时必须处理真实依赖，进入内部财政争议。

### B09 — The Price of Independence / 独立的代价

![代表们在预算会上争论共同基金的分配](public/factions/community/interior.webp)

外部压力持续，公共基金无法满足所有地区。共同代表会议从讨论扩张转向讨论谁先得到维修、医疗和生产设备，过去抽象的平等要求开始面对不同实际成本。

Robert提出统一财政协调，希望避免每个街区只顾自己。部分地方组织却认为中央已经失去足够的政治授权，不愿再次把多年积累交给一套可能随时遭到追诉的党务体系。

远郊代表带来一本磨破了皮的行车簿。市内送一趟药只需两条街，他们每周得绕过断桥跑上百里。按人头平分下来的汽油，连上个月最后两次出诊都没撑到。

Simone走访最早参与重建的人，发现他们并非都背弃理想。有居民愿意继续互助，却不再愿意让孩子的学校与一个全国性政治冲突绑定；也有人利用自主名义保护小范围利益。

最后，几个社区宣布脱离中央管理，保留自愿交换与部分共同服务。Robert无法阻止这一过程，Simone选择让资产去向与居民授权尽量公开，而不是把所有离开者列为叛徒。

> **Robert：** 如果留下来的条件，是我们必须阻止他们自己作决定，那我们保住的究竟是什么？

**收束：** 统一PLP失去共同体统合能力；独立未被写成毫无代价的纯粹胜利。

### B10 — A Thousand Communities / 千百个共同体

![仍在运转的街区合作社](public/chapters/act-7/route-commune.webp)

中央财政和统一党务已经难以维持，各地开始决定如何继续生活。Simone受邀见证一所学校、一间诊所和几家合作社的独立安排，曾经的党务干部如今以普通成员身份参加讨论。

并非所有机构都存续。有合作社被收购，有公共设施关闭，也有地方组织重新依赖帮派关系。任务让玩家逐处看到差异，而不是以一张“社区幸存”结局图掩去失败。

仍能延续的地方依靠的是实际劳动、经验和重新确认的管理规则。Helen坚持医疗独立，居民议会将公共财产与党内资产分开，工人重新选择自己的代表。

断桥那头来了一辆浅蓝色的送货车。车门上原来印党徽的地方换成了三家店的电话号码。司机说这几家合出了修车钱，星期二送面粉，星期五替诊所捎药，空车回来时还可以搭人。

Robert同意把中央不再能够承担的权利交还，Simone在一面即将取下党旗的墙边看见新的值班表。统一政党将结束，某些人却第一次有机会在没有最高领袖签字的情况下决定明天。

> **居民：** 我们会记得他们。但这间屋子以后要靠在这里的人一起管。

**收束：** R3保留部分制度遗产，统一组织仍汇入M64覆灭，不能写成PLP完整存续。

## R4 — The People's Government / 人民政府

Robert 曾被否决的选举路线重新成为实践方案。联合政府短暂推动全城改革，却在州与联邦压力、金融约束及内部裂变中倒台。

### B11 — The Ballot / 选票

![投票人将选票投入木制票箱](public/missions/b11.webp)

全城危机使部分传统政治力量寻求与UPF合作，Robert曾在Two Lines中被否决的选举和公开治理方案重新进入讨论。他没有借机要求所有人承认过去错了，只说明现在还存在一条可尝试的制度通路。

Simone联络居民、工会和地方组织，发现参与选举需要的能力与街头动员并不相同：候选人授权、公共承诺和持续问责都不能只靠个人威望代替。

党内有人认为这背离Trey路线，UPF盟友则要求明确联合纲领，不能把支持地方改革当作加入PLP。Robert接受联盟条件，也接受自己无法代表所有希望改变的人。

一名搬过三次家的选民被请到队伍旁边等候。Simone陪她在三本名册里找到了三个不同的旧住址。直到街坊送来最近一期的水费单，她才终于领到那张薄薄的选票。

投票与政治谈判形成新的多数基础，地方政府重组成为可能。Simone站在曾经很少欢迎她的公共登记处，意识到制度通路既能扩大参与，也会要求运动接受一系列此前在街头没有面对的约束。

Redmond向Robert提出有限的选举合作：共同公布公共服务纲领，尊重各参与组织的独立性，公开资金来源，并让候选人接受选民监督。Robert要求合作社与工人的经济权利进入纲领，而非只争取更多黑人出任公职。双方的谈判决定联合阵线的内容，不抹去Robert自身的政治主张。

> **Robert：** 这条路不是因为我今天坐在主席位置上就变得正确。它只是又一次摆在大家面前。

**收束：** R4制度路线开启，借鉴真实选举经验但提前扩写为虚构城市危机中的政治变化。

### B12 — City Hall / 市政厅

![市政厅前的广场与石阶](public/missions/b12.webp)

联合人民阵线取得市政治理权。市政厅里第一次出现许多过去只能在门口等待的人，但他们也很快发现，获得办公室不等于已经控制整座城市的财政、行政与公共服务。

Simone协助核对部门承诺与现实状况：积压的住房问题、既有合同、拖欠支出和不同群体的期待同时涌来。曾经可以批评政府的人，如今必须说明为何某项服务还不能立即恢复。

市政厅地下室有两排标着“已结案”的铁柜。Simone随手抽出一宗漏雨投诉，结案理由是住户已搬迁。她沿着地址往下查，发现同一间卧室先后换了五户人，屋顶一次都没修过。

Robert强调联合政府的代表性，UPF成员坚持保留自己的政治身份。Bellandi家族内部有愿意协助交接的人，也有担心失去利益和历史地位的强硬派，地方机器并未一夜消失。

联合人民阵线取得市政权力后，Robert要求居民投诉审查、公开纪律记录和限制政治情报共享。Brennan以警员士气与机构自主反对，市政胜利由此进入具体公共权力的改革。

第一次公开市政会议不完全顺利，居民对革命代表同样提出尖锐质询。Simone听见有人用她过去说过的话追问她，明白真正的公开权力应当容许这种不舒服。

联合人民阵线取得市政权力后，Redmond协调部分议会支持与居民服务渠道。他继续担任议员，不自动成为市长；Bellandi原有市长职位的终章变化由本路线既有政府重组处理。Simone第一次发现，支持改革的议员仍可能在具体拨款上投下不同的票。

> **居民：** 以前你们说他们不听我们。现在轮到你们坐在里面，还听不听？
>
> **Brennan：** 当你们要求整个警局向街上的委员会解释自己时，你们要求的已经是另一种城市。

**收束：** 联合政府获得实际治理位置，继而面对预算、合同与持续问责。

### B13 — Government of the People / 人民的治理

![志愿者在街边接力搬运物资](public/coalition/mutual-aid.webp)

Robert与Simone开始推动城市级公共住房、合作生产、医疗与民主预算。原来只在少数街区存在的制度，如今需要面对整座城市不同人口与经济条件。

Simone坚持把社区实践转为可以公开审查的安排，而不是仅将党内成员放进旧职位。工人要求参与管理，医疗机构要求专业独立，居民则希望非支持者也能获得平等服务。

改革有真实成果：部分住房修复、公共服务扩大，过去未被纳入预算的照护劳动被正式讨论。但财政不足与部门阻力同样真实，联盟内部开始争论哪些承诺可以延后。

修好屋顶的那天，住户不肯在验收单上签名。工头等得不耐烦，她干脆接了根水管，请他上去往屋瓦上浇水。楼下的人等了十分钟，终于把那只放在床头的搪瓷盆收了起来。

Robert获得对自己政治路线的短暂实践机会，却发现合法职位不能自动解除外部约束。任务结尾，一次成功开门的公共设施与一项被迫搁置的计划同时出现，治理不再只有象征性的胜利。

一项公共工程改革遇到黑人小承包商与合作社的争执。Redmond要求改革提供透明、可进入的承包规则，合作社代表则反对用更多私人承包取代劳动者对设施的决定权。Robert与Simone需要把用工、工资、审核和所有权分别谈清楚，避免由肤色相同推定经济利益一致。

> **Simone：** 我们不能只把过去帮助过的那些人带进来，其他人也住在这座城市。
>
> **Robert：** 我们讨论的还包括谁拥有它，谁做决定。不能只问合同交给谁。

**收束：** 制度改革留下可能延续的成果，同时积累联合政府财政与政治危机。

### B14 — The Constitutional Crisis / 宪制危机

![州府走廊里等待答复的市政代表](public/factions/state/interior.webp)

州政府质疑联合政府若干决定，联邦机构加强审查，金融与传统商业关系也开始收紧。Rhode将地方治理争议提升为州级秩序问题，城市内部则对如何回应出现分裂。

Robert主张依法争取权限并谈判保护改革，部分党员认为这种克制只会让对手逐步夺回主动。工会和社区代表既希望继续改革，也担心公共服务因持续对抗而停摆。

Simone参加一场漫长的预算与权限会议，发现每个政治立场背后都有具体生活代价。保住某个项目可能意味着接受其他条件，坚持全部方案则可能使所有资金中断。

财政处送来两份抬头不同的公函。州里要求冻结拨款，市里的合同却规定明早以前必须付清尾款。Simone把两封信递给等在门口的工头，他只问了一句，明天还要不要叫人来上班。

Brennan抵制外部监督，Vance则执行州政府与市政改革冲突下的州级警务措施。两者立场可能相近，指挥来源和责任仍不同；市政府不能通过一次宣布改革就消除所有机构阻力。

联合政府未能形成足够稳定的一致。外部压力真实存在，内部的路线、资源与授权争议也无法仅用“遭到阴谋破坏”解释。宪制危机开始侵蚀原本的共同执政基础。

州级压力使Redmond面对来自商户、公共雇员和激进居民的相反要求。他愿意支持合法公开的城市改革，也要求紧急措施有时限并接受议会监督。是否继续投票支持联合政府，取决于前期真实兑现的承诺与治理责任；这不是一封秘密文件就能证明的统一背叛。

> **Robert：** 我们能证明一项决定合法，却未必能让所有人继续愿意共同承担它的代价。

**收束：** R4进入治理与联盟双重危机，不把州、联邦、法院与资本写成Hale的统一下属。

### B15 — The Last Administration / 最后的政府

![市政会议结束前的最后一轮交接](public/chapters/act-7/route-government.webp)

联合政府失去足够支持，原先共同进入市政厅的力量开始分别寻求出路。有团体愿意接受新的有限改革协议，有人准备继续对抗，也有人希望先保住现有工作和服务。

Simone协助安排公共服务交接，不愿让政治失败直接变成居民生活的突然中断。部分改革得到保留，部分被撤回，更多事项陷入长期争议。

新任办事员照清单接收钥匙，唯独找不到地下室档案柜的那一把。Simone领他下楼，拉开从来没上过锁的柜门，指着最上面一摞投诉说，先从这些写着“已结案”的看起。

Robert面对自己曾主张的道路同样无法挽救组织这一现实。他没有因此宣布所有制度实践毫无价值，也不能把失败只解释为没有得到足够忠诚。

最后一次离开市政厅时，Simone看到墙上已经准备更换的名牌。她带走的是需要继续安置的居民名单，不是一份证明革命曾经成功的纪念品。统一PLP在此后进入M64的最终解体。

联合政府倒台时，Redmond争取让教师工资、基层医疗和就业项目的必要支出继续通过审议，也可能为了保住其中一项而接受一份令旧盟友失望的折中案。市政危机结束了统一执政联盟，不能把所有失败归结为他一个人的选择。居民会记住他保住了什么，也会记住他放弃了谁。

> **Simone：** 那些已经开门的地方呢？
>
> **Robert：** 能留下一个，就认真留住一个。不能因为政府倒了，就说他们的生活也没有意义。

**收束：** R4人民政府倒台，部分城市改革可保留，Robert固定归宿仍为组织覆灭后赴好莱坞。

## R5 — The Fallen Republic / 共和国之殇

人民委员会与旧政府形成双重权力，临时人民政府接管城市。总统公开拒绝承认，联邦军事干预与联盟裂化最终摧毁政权。

### B16 — Dual Power / 双重权力

![从高处俯瞰行政中心与河岸街区](public/missions/b16.webp)

城市原有行政体系难以维持正常运转，居民委员会、工会、合作社和老兵网络却承担越来越多实际公共事务。Simone发现，很多人先去社区协调点，再考虑是否还需要联系市政府。

Robert试图界定这种权力的来源：临时应对危机不等于已经取得无限授权。部分代表希望尽快接管公共机构，另一些则要求先明确选举、罢免和服务边界。

同一条街上来了两辆清运车，一辆听市政处调派，一辆由居民委员会雇来。两边司机吵着要对方让路，直到有人跑来报信，说隔壁医院的废物已经三天没人收了。

旧政府仍有法律与行政资源，也有继续工作的普通公务人员。Simone与他们接触时不能把所有人都视为敌人，因为供水、医院与家庭生活不会因两种权力同时存在而停止。

一场联合会议宣布扩大临时公共协调，市政府却拒绝承认其合法性。两套决定开始相互冲突，城市进入双重权力状态，革命第一次超越街区和运动，触及谁有权代表全城的问题。

> **Robert：** 接到更多求助，不等于所有居民已经把未来交给我们。

**收束：** R5形成双重权力，临时政府的授权与代表性问题被明确提出。

### B17 — The Red City / 红色之城

![临时政府与各界代表召开会议](public/organizations/people-assembly.webp)

原有治理危机进一步扩大，多个社会组织共同成立临时人民政府。Robert成为主要政治代表之一，Simone负责协调公共经济与社会服务，却不因此自动成为唯一最高领导。

市政厅中挂起Marcus K、Franklin与Trey的肖像。Simone第一次从里面望向自己过去只能经过的广场，想起街头岁月对权力的想象，如今桌上却全是食品、工资、住房和伤者名单。

临时政府试图把合作经济、公共医疗与居民民主推向全城。部分公务人员愿意协助，部分退出，非支持者则要求确认自己的生活与财产会受到怎样对待。

临时政府第一次受理投诉，递上来的就是两张清运费账单。居民问往后究竟交给谁。负责财政的代表迟迟答不上来，Simone便请车队的人把明早的排班表也拿来，当场对着街名排了一遍。

Simone坚持把政治理想转成可以接受质询的具体安排。居民公开反对一项方案时，有党员想用危机压住讨论，她却想起最早互助住所的账本：如果权力只在规模扩大时变得不可质疑，革命就失去了自身承诺。

> **Simone：** 他们没有因为我们进了这间屋子，就失去不同意我们的权利。

**收束：** 最高政治规模实现，但代表性、日常行政与内部分歧始终存在。

### B18 — Presidential Address / 总统讲话

![电视演播室的摄影机和总统讲台](public/factions/federal/interior.webp)

总统Noland在全国讲话中拒绝承认New Carthage临时政权。新闻用法律、秩序与国家权威解释危机，城市内部的不同声音则被压缩为一个需要国家回应的问题。

Simone在公共食堂与居民一起看完讲话。有人害怕战争进入城市，有人希望政府会谈判，也有人认为退让将使多年建设全部白费。地方危机已经超出任何一名社区组织者能够独自处理的范围。

总统说到恢复秩序时，食堂里的电视突然失了声。有人把收音机搬上柜台，声音比画面慢了几秒。等广播追上来，站在门边的一家人已经开始商量，该先去接孩子还是回家拿药。

Robert召集临时政府与UPF代表，要求明确各方仍愿承担的责任。Leon提醒不能让老兵家庭再次成为只在政治语言里被尊敬的人，医疗人员要求优先保障居民照护。

任务不补定总统是否掌握Black Winter全部秘密，也不虚构已经完成的具体军事授权程序。它呈现的是最高行政权力公开拒绝地方临时政权后，政治谈判空间和公众恐惧发生的变化。

> **Leon：** 我见过把普通人的生活叫成一个目标的讲话。我们得先记住，这里住着谁。

**收束：** 国家级政治人物直接进入终章，知情范围与授权细节仍待后续剧本确定。

### B19 — Federal Intervention / 联邦干预

![军用车辆驶入居民街道](public/chapters/act-7/route-republic.webp)

联邦军事力量介入危机，Douglas Mercer以联邦高级指挥官身份出现，Hargrove参与州级行动。两者的法律依据、职责与协同程序保留待定，不能简单写成Hale的私人武装。

Simone的首要工作转为居民保护、伤者照护与公共服务维持。前期合作社、诊所、交通关系和跨社区信任在压力下接受检验，资源不足的地方必须求助于与自己政治立场不同的人。

临时政府内部争论是否继续对抗、接受谈判或优先疏散。Robert努力保留共同决定程序，却发现形势变化不断快于会议，地方组织开始依据自身居民处境行动。

停电以后，药房的冰柜逐渐回温。Helen托人找来冰块，几个孩子把家里的保温瓶排在窗台上。Simone照护士念出的名字，把每瓶药和它的主人一一对上，赶在天黑前送走最后一批。

城市生活在介入中大范围中断。Simone发现，没有一次个人行动能同时恢复医院、供水和街区信任；普通士兵、居民和公务人员也在制度压力下作出不同选择，而所有人的生活正被无法独自决定的冲突改变。

Vance承担州警职责，与Hargrove的州国民警卫队及Mercer的联邦军事指挥分列。道路、平民处置与军事行动分别记录；这段直接军事介入仅属于R5。

夜间，一间临时诊疗点仍在运行。Helen要求所有人先放下政治身份帮助病人，Simone留在那里，直到新一批居民被送到安全空间。革命的宏大规模最终仍落在一个个需要活过今晚的人身上。

> **Helen：** 先问他哪里受伤。其他身份，等他能回答的时候再说。

**收束：** R5进入最高烈度危机，居民安全、公共服务和联盟分歧共同决定这一阶段的代价。

### B20 — The Fallen Republic / 共和国之殇

![临时政府的工作人员抱着纸箱走下台阶](public/missions/b20.webp)

临时人民政府在持续外部干预和内部裂变中失去统一运作能力。部分部门仍在执行最初决定，另一些已经自行谈判或退出，Robert难以确认自己签下的安排还能覆盖哪些地区。

Simone联系地方代表，听到并不相同的失败解释：有人认为妥协过多，有人认为对抗过久，也有人认为中央从未真正理解社区能够承受的代价。

她与Robert试图保住患者、公共财产和被捕者的基本安排。没有一场最后演说能重新统一所有人，昔日的共同肖像也无法代替现实授权。

楼梯拐角翻了一箱档案。一个办事员蹲在地上，从纷乱的纸张里挑出夹着蓝纸的那一叠。他说那是被捕者家属留下的唯一一份回信地址，得有人带下楼去。Simone把自己的空提包递给他。

临时政权最终被镇压。Simone存活并见证其覆灭，Robert同样活着完成最后责任；具体拘押、谈判与离开方式随已选人物处境而变。市政厅重新易手，革命曾经接管全城的事实没有因此被抹去，但它也无法继续作为现实政权存在。

> **Robert：** 我还在这里，不等于这个政府还在。
>
> **Simone：** 那就别让最后的决定只剩下谁还握着印章。

**收束：** R5临时政府覆灭，人民政权高点与其失败同时保留，进入最后接受事实的B21。

### B21 — No More Panthers / 再无黑豹

![党部人去楼空，邻近厨房仍有灯光](public/organizations/after-the-party.webp)

残余干部寻找重新召集会议的可能，却发现地方分部已经无法接受同一种指令。有些人仍使用旧名称，有些开始以合作社或居民委员会独立运作，也有旧部回到街头利益网络。

Robert与Simone会见最后一批愿意参加讨论的人。会议不再能够代表整个城市，也无法恢复逝去领袖的权威。他们必须向仍在等待命令的年轻成员说明，中央组织已经不能继续承担此前的承诺。

Simone面对最难说出口的一件事：继续声称组织存在，有时只是把自己无法接受的结局交给别人付出代价。她把仍可实现的援助与无法兑现的政治保证分开。

最后一位赶来开会的代表带着一串钥匙。他说原来的分部现在只剩厨房还在用，厨师们商量过了，愿意继续给街坊做饭。至于能不能替他们投票，他把钥匙搁在桌上，摇了摇头。

最后，幸存者决定转入M64的资产、人员与公共服务交代。Robert没有宣布思想从此消失，只承认统一政党与临时政权的历史已经结束。Simone走出会议室，仍需面对这座已经改变过、也再次伤害过她的城市。

> **Simone：** 我们不能再用一个已经无法保护他们的名字，要求他们继续等下去。

**收束：** R5明确汇入M64，而非在B21另设一次独立解散或让Simone死亡。

### M64 — The Last Panther / 最后的黑豹

![敞开的党部大门和打包中的纸箱](public/storylines/revolution/office-after.webp)

终章危机之后，统一的黑豹解放党已经无法恢复。具体景象随路线而异：总部可能被封，领导层可能四散，也可能仍有条件召开最后一次会议。Robert与Simone都必须承认，原有中央组织不再能够代表所有留下的人。

会议若能举行，讨论的不再是下一场革命计划，而是剩余公共资产、受伤成员、被捕者法律援助、患者照护与失去收入的家庭。若会议无法举行，这些责任被压缩成电话、探视和零散的最后联络。

部分地方分部转为独立合作社与居民组织，部分人进入其他政治团体，Ed的旧部及重新依赖地下经济的党员也在争夺城市空间。它们不会因为曾经共享党旗就拥有同样的未来。

整理从互助住所带回的旧物时，Simone翻出一本薄薄的钥匙登记簿。借钥匙的人有的搬走了，有的早已去世，还有几户至今住在那栋房子里。她把这几页撕下来，连同挂着门牌号的钥匙交给了住户。

Simone与Robert最后一次回望最初党部。墙上仍有Free Trey海报、Franklin的照片和已经过时的规划图。Hale可以晋升、受调查、失去职位或在虚构冲突中死亡，但他的个人命运都不能使组织复活。

党旗被收下，档案被分别保存。Robert没有把这段经历简单宣判为毫无意义，Simone也没有得到可以抵消所有代价的最终胜利。她走出门时仍然活着，街区里的人依旧需要决定明天如何生活。

PLP最终覆灭后，Redmond收到Simone保存公共服务档案和协助受影响家庭的请求。他可以提供依法争取的服务、法律联系和公开政治支持，却不能承诺撤销他无权控制的司法程序。两人面对的分歧没有随组织结束消失：一项服务得以继续，是否也意味着居民只能再次依赖少数中间人。

> **Robert：** 我们现在得把留下的东西交代清楚。
>
> **Simone：** 包括哪些东西，从来就不该属于党部。

**收束：** 统一组织固定覆灭，Robert完成最后责任后进入E01，Simone的法律身份与社会归宿进入候选尾声。

## 尾声 · 最后的幸存者

### E01 — Fade Out / 淡出

![离城列车旁的行李与送行人](public/chapters/epilogue/fade-out.webp)

组织覆灭后，Robert把保存多年的党报、照片、会议记录和政治文章装进箱子。他终于决定前往好莱坞发展电影编剧事业，此时离开不再是一次路线失败后的赌气，而是完成责任以后的生活选择。

Simone若拥有自由身份，会开车送他去车站。两人经过最早党部、早餐中心旧址、Blackwood废墟和以Franklin命名的社区学校。每一处地方都足够让他们停下，却谁也没有要求汽车一直停在那里。

Robert谈起组织最初只有几个人、一间办公室和一份尚不知能否实现的计划。他不把Trey写成最后失败的唯一责任人，也不隐去自己曾经追逐权力、感到失望和重新承担责任的经历。

如果Simone已经被捕，告别改由探视或信件完成；处于逃亡状态时则可用无法公开寄出的信与可信联系传达。场景形式服从她的法律处境，不能让通缉者在无人回应的情况下公开送站。

Robert在行李里给一摞空白稿纸腾出位置。最上面一张只写了两行，一行是当年那间店铺的地址，另一行问，开门第一天，是谁爬上梯子把招牌挂歪的？

Robert说希望写下的不只是领导人的名字，还包括每天来开门的人、被误解的人和没有活到最后的人。Simone不必认同他对每件事的解释，但知道记录本身也是一种尚未结束的责任。

火车或离城画面结束这段人物弧光。Robert仍可能与Simone通信，成为她在另一座城市可以寻找的人；他不再返回接管已经消失的统一PLP。

> **Robert：** 后来我们有了那么多东西，却越来越难坐在同一张桌子前。也许我应该把它写下来。
>
> **Simone：** 别把那些端盘子、修屋顶的人忘了。

**收束：** Robert固定赴好莱坞。编剧生涯属于虚构人物归宿，不能当作Bobby Seale史实。

### E02 — The Fugitive / 逃亡者

![深夜的西区街道与灯火未熄的店铺](public/missions/e02.webp)

镇压与组织解体后，Simone成为通缉犯。过去能在不同街区公开来往的行动部长，如今必须接受许多门不能再直接走进去的现实，原有的公开资产与关系也不再可靠。

旧街头朋友有的愿意帮助她，有的要求偿还过去的人情，还有人已经成为新利益网络的一部分。她不能把革命时期的忠诚自动兑换成所有人今天承担的风险。

Vivian坚持继续医疗与研究工作，姐妹只能以适合当时处境的方式保持联系。她们没有重新回到序章那种姐姐替妹妹决定安全的关系，而是各自说明能够承担的界限。

街角餐馆还卖从前那种馅饼。Simone隔着玻璃看见老板娘把最后一块切成两半，照旧给晚班司机留一半。她在门口站到灯灭，才想起自己已经很久没有坐下来吃过一顿热饭。

Simone经过曾经的公共设施，看见一些已经消失，另一些还由普通人维持。她对城市的理解远比早年复杂，却必须再次面对地下社会诱惑：有些权力似乎伸手可得，代价是重新决定谁来为自己付出。

尾声不宣布她从此成为新的最高犯罪领袖。她仍有可变选择，但必然活着进入革命之后的世界，带着无法公开完整讲述的过去继续生活。

> **Simone：** 以前我以为，只要躲开了他们，就算自由。现在我知道，自由还得有一个能回去的生活。

**收束：** 法律处境为逃亡，个人存活固定。后续是否获得和解或改变身份仍可与其他尾声衔接。

### E03 — Years Behind Bars / 铁窗岁月

![狱中的Simone在窗下读家书](public/missions/e03.webp)

Simone在组织覆灭后的司法程序中被判刑。她没有在监狱门关闭时失去全部故事，时间通过探视、信件、日常劳动和断续消息继续流动。

最初她不断询问组织是否还能恢复。后来送来的消息变成某个合作社独立、一位旧成员搬家、某个党员重新成为帮派人物。统一历史逐渐变成许多互不一致的私人近况。

Vivian或其他可信联系人继续探视，既带来帮助，也拒绝把自己的生活全部冻结在等待她的状态中。Robert的告别可以在此阶段以信件或探视完成，前往好莱坞仍发生在组织结束之后。

有封信里夹着一张孩子画的街景，画纸太宽，寄信的人把两端折了进来。Simone起初没认出那条街。等她把纸完全摊平，才看见画在最边上的老修理厂，旁边多了一座公共汽车站。

多年后获释，Simone重新走进New Carthage。某些地标已经被改建，年轻居民不一定认识她；她曾认为无法消失的政治标语，反而只剩在档案照片里。

她来到仍然开门的一处社区机构，第一次不是作为领导人，而是作为需要重新安排生活的人走进去。尾声承认失去的时间，也让她拥有被帮助、重新工作和继续选择的空间。

> **Vivian：** 城里还有很多人记得你。可他们也一直在过自己的日子。

**收束：** 服刑后获释进入开放世界，年代可超出1972。具体刑期与案件程序待剧本深化，不编造固定法律结论。

### E04 — The Pardoned / 被特赦者

![Simone在窗前拆阅特赦文件](public/missions/e04.webp)

持续的公开争议、政治和解与地方关系，为Simone的法律处境带来转机。Bellandi家族可能在其中发挥作用，但不是每条路线都必须依靠同一名政治人物。

和解讨论伴随条件、公共解释与不同人的不满。有人认为她不该获释，有人担心特赦使真实伤害被掩盖，也有人认为长期冲突需要为幸存者留下重新生活的可能。

Simone必须决定接受怎样的公开身份。她不能把法律上的宽免说成过去每项行为都获得道德认可，也不能要求受害者因为政治局势变化就放弃自己的记忆。

办事员把特赦文件推到她面前，照例问要几份副本。Simone本想说一份，想起这些年替她往返各个窗口的人，又改口要了两份。走到楼下，她才发现自己一直把那两张纸攥在手里。

Vivian提醒她，自由以后仍然需要回答如何生活的问题。若Bellandi关系促成这次转机，家族也可能希望她继续发挥政治或商业影响，E06的权力掮客身份因此成为可能而非必然。

尾声结束于Simone走出一间不再决定她是否可以离开的办公室。城市没有等她获得完整解释才继续，她也终于必须在“活下来”之外重新选择自己的位置。

> **Simone：** 他们可以让我不再被关住，不能替所有人宣布已经原谅了我。

**收束：** 法律处境为特赦或相应政治和解路径；不同机构的权限与程序细节仍待设定。

### E05 — Not Guilty / 无罪释放

![Simone走下法院台阶，街道就在眼前](public/missions/e05.webp)

针对Simone的指控在后续程序中未能成立。具体路线可以是指控撤销、程序与证据问题导致案件不能继续，或审判后未获有罪认定；这些程序不能在正文中混成同一种法律判决。

律师告知结果时，她没有立刻感到故事已经结束。那些年真正发生的街头犯罪、组织责任与政治伤害，不会因为某几项指控无法证明而全部被抹去。

走出法院，她下意识地在日历上翻找下一次开庭的日期。律师轻轻合上那本小册子，说星期四不用来了。她在台阶上让开一条路，给另一家正匆匆往里赶的人。

Simone回到社区，遇见欢迎她的人，也遇见仍不愿与她来往的家庭。她学习接受别人对其经历拥有不同评价，而不再要求法律结论成为对所有私人关系的命令。

Robert的告别可以在她已经拥有自由身份时于车站完成，Vivian也能公开邀请她到仍然运转的诊所。若她继续进入Bellandi网络，这一法律结局可以与E06组合。

最后，她第一次在没有急迫党务、拘捕危机或继承责任的情况下安排下一周。获得自由不是回到从前，而是需要在已经改变的城市里重新建立一种可持续生活。

> **律师：** 这个案件结束了。
>
> **Simone：** 我知道。只是还有很多事情，不归这个案件决定。

**收束：** 未被定罪与道德完美区分；具体司法分支待选择，个人结局可联动其他社会身份。

### E06 — The Broker / 权力掮客

![办公室的书桌上放着电话和文件](public/storylines/bellandi/network-after.webp)

统一PLP覆灭之后，在这条候选个人去向中，Simone选择以独立掮客身份进入Bellandi家族的政商合作网络。她熟悉工会、商户、合作社与地下关系，能够让许多彼此不愿直接交谈的人重新坐到一起。这是革命之后对个人影响力的安排，不意味着她此前已经属于家族。

过去她把这种能力用于PLP，如今它可能成为个人权力的基础。年轻政客希望得到居民信任，企业需要处理街区关系，旧成员则来寻找工作、保护或一条通向合法生活的路。

她能够促成真实帮助，也可能让公共事务重新依赖少数人的私人电话。Vivian不因姐妹关系替她背书，独立合作社也坚持合同与账目应当公开，避免新的中间人重新垄断全部资源。

一位店主请她过问一张拖了半年的营业执照。Simone拨通电话，没等咖啡凉下来，对方就答应下午受理。店主走后，秘书拿着一叠同样的申请进来，问下一通该替谁打。

Simone回到M22经Clarence引介、与Bellandi Sr.正式会谈的市政空间，发现自己如今也成为别人等待的联络者。曾经的来访者开始替各方安排会面，使她必须面对：她究竟扩大了普通人说话的空间，还是只成为更了解他们的新权力人物。

尾声允许黑白社会影响并存，却不把“获得更多个人权力”自动写成革命成功。她可以与特赦、未被定罪或获释等法律处境组合，但统一PLP不会因此重新出现。

> **Simone：** 如果每个人办事都得先找我，那我们到底改变了什么？

**收束：** E06社会身份成立，与法律结局可组合，持续保留革命权力与个人权力的张力。

### E07 — The Survivor / 幸存者

![Simone独自在小餐馆里歇脚](public/characters/simone/off-duty-afro.webp)

Simone没有加入新的统一政党，也不以Bellandi网络中的职位定义自己。她开始安排一份能够持续的工作与住处，发现普通生活同样需要耐心与关系。

有人希望她再组织一次运动，有人请她给年轻成员讲过去，她有时接受，有时拒绝。她不必以永不停止承担所有责任的方式，证明自己没有背弃死去的人。

Vivian继续独立的医疗事业，Leon根据既有经历继续老兵互助，旧朋友则各自过着并不完全符合革命理想的日子。Simone可以与他们保持联系，却不再把所有关系收编成一个组织网络。

她在柜台前点了份早餐，顺口问今天还缺几个人。侍者以为她在找工作，撕下一张招工启事递过来。Simone看完上面的钟点和时薪，折好放进口袋，慢慢吃完了盘子里的东西。

她走进曾经参与建立的合作商店买东西，店员可能认识她，也可能只把她当作普通顾客。一场关于价格和采购的日常争论，让她想起共同体曾经真正要改变的生活。

结尾不以新的头衔作为奖赏。Simone活着，能够接受帮助、拒绝某些要求，也能够继续参与具体事务。最后的幸存者并非必须成为最后一位领袖。

> **Simone：** 我可以帮这一次。可接下来怎么做，得让在这里生活的人自己决定。

**收束：** E07呈现独立生活的社会身份，不等于她的政治记忆或私人责任全部消失。

### E08 — After the Revolution / 革命之后

![革命过后重新开张的街区店铺](public/chapters/epilogue/open-door.webp)

革命之后的New Carthage以开放世界重新出现。相同地图记录了不同路线的痕迹：旧总部可能空置，市政设施可能保留部分改革，一些合作社独立继续，另一些街区重新由犯罪势力控制。

Simone走过初期出现的理发店、夜总会、修理厂、Isaiah的住所和公共医疗中心。镜头不通过旁白裁定一切成功或失败，而让居民谈工资、租金、亲人和以后想过的生活。

昔日党员形成新的帮派、合作组织、工会网络和地方政治团体。有人继承Franklin的互助实践，有人认同Robert的制度路线，有人只保留Trey的肖像，也有人借旧名义追逐个人利益。

Vivian的研究与患者权利工作、Leon的老兵组织以及Robert寄来的信，都可以作为仍在延续的关系出现。主要人物的具体日常场景服从此前路线与法律处境，不为每名配角强制增加未经确认的命运。

一辆送面包的车在路口抛了锚。几个年轻人把货卸上自行车，边骑边喊各家的门牌号。Simone让开路，看着最后一个孩子拐错了弯。她喊了一声，那孩子又从街角探出头来，等她指路。

最后，Simone回到最早互助住所附近。有人正在争论一笔公共费用，也有人只是准备晚饭。她可以停下帮忙，也可以继续走向自己的生活。统一的PLP结束了，但城市并没有随着它停止要求每个人作出选择。

革命后的街区里，Redmond的服务处仍可能开门。一位青年因就业计划获得工资，一家商户因承包规则不满而退出支持，曾经的党员则继续质问他在危机中的投票。Simone能够以自由身份进入、通过代理人联系或从其他处境得知这些变化；其具体呈现依法律结局决定，不预设她在此刻必已获释。

> **居民：** 你以前来过这里吗？
>
> **Simone：** 来过。那时候门还没修好。

**收束：** E08回到革命之后的城市，保留制度遗产、派系裂化与人物继续生活的空间；Simone始终存活。


<a id="storyline-paths"></a>

## 15. 不同故事线

人物与主题线可以交叉，五条终章路线互斥。下列阶段为同一任务全文的不同阅读编排，不改变V5.0固定事实。每条线另见docs/storylines下的独立文档。

### SL01 — Simone与五位领导人 / 黑豹党的崛起与覆灭

从夜班女工的计件票，到救济款背后的两本账，Simone与五位领导人共同经历建党、流亡与重建。谁能替社区作决定，谁又得为后果负责？

| 阶段 | 剧情走向 | 对应任务 |
|---|---|---|
| 私人保护走向共同生活（1963—1966） | Simone在服务处遇见替女工讨薪的Evelyn。Marcus之死让她靠近Trey和Robert。Velvet的住户决定自己投票，出资人第一次让出决定权。 | M01、M03、M04、M05、M09、M10、M11 |
| 四方合作把理想变成日常（1966—1967） | Trey提供方向，Robert建立制度，Franklin联结居民，Ed带来街头力量。厨房、诊所与合作社让Simone看到另一种城市生活，也让财政、行动与公共责任的分歧逐渐显现。Evelyn把女工照护和性少数住户的代表资格带进纲领会议。 | M12、M13、M16、M17、M18、M19、M20 |
| 缺席的领袖与被毁的繁荣（1967—1969） | Trey入狱，Robert接管。Kingwood遇刺后，Simone与Ed参与袭击警察局。Ed因司法压力出逃古巴，联邦方面借追查他的国内关系轰炸Blackwood。 | M21、M22、M26、M27、M28、M30、M31、M32、M33、M34 |
| 失去伙伴，也失去群众信任（1969—1970） | Evelyn接替Ed，与Robert、Franklin组成灾后领导三角。Simone接手Ed的犯罪和地下势力。Franklin遇害、Robert遭追诉之后，两人在救济单上签下的名字，成了商户追究责任的依据。 | M35、M36、M37、M38、M39、M40、M41、M42、M43、M44 |
| 重归统一，仍要回答谁能决定（1970—1972） | Trey归来、访华并驱逐Ed，Robert的制度路线随后被否决。Simone继续建设第二共同体，既支持统一，也要求居民、医疗机构与性少数组织拥有真实自主。Robert淡出核心但始终留城。Evelyn重提代表资格，Black Winter文件揭开轰炸前的决策过程。 | M47、M48、M49、M50、M51、M52、M53、M54、M58 |
| 第二次接管与最后革命（1972） | Trey死亡让各派短暂团结，Robert承担最后领导责任。Leon的老兵运动与城市危机汇合后，Simone多年建立的经济与社会关系决定革命可以达到怎样的高点。读到M63后，可选择下方一条终章路线，再回到M64。 | M59、M60、M61、M62、M63 |
| 组织结束，人生分向不同道路（1972及以后） | M64结束统一PLP；E01固定完成Robert告别。其余个人尾声按条件组合或选择，不应连续理解为同一条人生里必然逐次发生的事。E08把这些人生重新放回革命之后的城市。 | M64、E01、E02、E03、E04、E05、E06、E07、E08 |

**最终去向：** Franklin和Trey死亡，Ed被驱逐，Robert两次接管并在组织覆灭后赴好莱坞。统一PLP终结，Simone在所有路线存活；她可能拥有不同法律处境与社会身份，留下的公共制度也不完全相同。

### SL02 — Vivian与Caldwell / 科学、医学伦理与公共权力

从相信教育与专业权威的大学新生，读到坚持患者选择权的独立研究者。沿这条线，调查由一张普通医疗卡起步，经过质疑、阻碍、证据损失和重新核验，最终让受害者成为能够自己发声的人。

| 阶段 | 剧情走向 | 对应任务 |
|---|---|---|
| 进入制度，相信制度（1963—1967） | 联邦介入帮助Vivian入学，她因此更相信教育与科学能够带来改变。Isaiah的医疗卡最初只是一项疑问，社区诊所则让她接触到大学文件之外的患者生活。 | M01、M02、M07、M18 |
| 疑问变成可验证的调查（1967—1969） | 长期观察与治疗记录之间的不相称，迫使Vivian重新审视权威。Caldwell以经验和科研价值回应，她则学习把怀疑与能够证明的事实分开，并保护患者的自主与隐私。 | M24、M25 |
| 灾难中失去证据，先照顾活着的人（1969） | Blackwood轰炸使部分资料遗失。研究暂时让位于救援和公共卫生，Vivian与姐姐因职责不同承受不同压力，但受灾患者的存在也提醒她：揭露不是调查唯一的目的。 | M34、M35 |
| 在政治压力下保持研究自主（1970—1972） | 校园枪击与Audrey被捕使学术、反战和司法网络交汇。第二共同体提供新的公共医疗空间，但Vivian必须同时抵抗国家机构和革命组织可能对患者权利施加的压力。 Audrey与Vivian的大学师友关系连接校园声援和研究伦理，医学调查仍由Vivian主导。 | M45、M46、M53 |
| 让患者说出自己的历史（1972） | 举报人、记者、医学人员和受害者共同恢复证据。公开的中心不只是推翻一位教授的说法，而是让长期被隐瞒的人知道发生了什么、决定如何作证，并获得应有照护。 | M55 |
| 揭露之后，制度仍要继续建立（1972及以后） | Black Winter与医学掩盖的关系公开，不等于实验由FBI从头组织。组织覆灭后，患者权利与专业医疗仍可作为独立事业延续，Vivian的道路不随PLP终结。 | M58、E08 |

**最终去向：** 医学研究在1972年被公开，伦理调查和责任追究不会在一夜完成。Vivian继续维护知情同意、隐私与医疗独立；Simone提供支持，不能替她决定调查方法和公布内容。

### SL03 — Franklin与O'Connor / 群众理想、信任与背叛

这条线从Simone与O'Connor的友谊读起，重点观察安全工作、共同生活和政治信任如何逐渐重叠。它保留玩家当时的有限认知：早期可疑之处不会被提前解说成已经证实的线人行为。

| 阶段 | 剧情走向 | 对应任务 |
|---|---|---|
| 街头伙伴许下看门的承诺（1965—1966） | O'Connor先是能帮助Simone渡过麻烦、照顾朋友的人。被捕获释在当时没有完整解释；他参与Our House，又把私人忠诚带入一个真正需要相互信任的公共空间。 | M03、M06、M11 |
| 被信任的人掌握越来越多信息（1966—1969） | 公开行动和安全事务使O'Connor的细致成为组织优势。Trey缺席以后，他进入各部门的联系网络；此时Franklin的社区工作也让公共理想拥有越来越广泛的群众基础。 | M14、M16、M17、M19、M21 |
| 同一场救援，同一个葬礼（1969） | 灾后联盟扩大，Franklin的政治影响力随之上升。谋杀发生以后，O'Connor仍站在Simone身边帮助善后，他在葬礼上的存在使日后的揭露不仅是一份档案结论。 | M34、M35、M37、M38、M39 |
| 恐惧伤害了真正需要保护的人（1969—1970） | 线人恐慌导致错误指控和真实党内犯罪，真正的线人却仍在安全体系中。地下经济扩张期间，O'Connor继续与Simone共事；读者需要看到信任如何持续，而不是把所有成员都写成早已察觉。 | M40、M42 |
| 证据重新排列共同记忆（1971—1972） | Simone核验档案后才确认线人身份与Franklin案件关联。最终对峙既要求承担责任，也承认共同经历曾经真实存在；宽恕或惩罚都不提供复活死者的补偿。 | M56、M57 |
| 背叛公开，组织仍有自己的责任（1972及以后） | Black Winter曝光使外部政治迫害得到解释，但组织的犯罪化、权力竞争和权威集中仍有独立原因。幸存者带着这些无法相互抵消的记忆进入革命之后。 | M58、E08 |

**最终去向：** Franklin固定遇害，O'Connor直到M56才被证据揭穿。M57保留作证、受审、离城或决裂等方向；他的最终命运仍待选择，任何一种都不能弥补Franklin的死亡，也不能解释全部党内问题。

### SL04 — Robert与Harrington / 革命路线、司法与组织责任

沿Robert的工作与司法经历阅读：他从组织的行政核心成为第一次代理领导人，又在追诉、路线失败与淡出之后回到最后责任。这条线关心合法程序、真实犯罪和政治迫害如何同时存在。

| 阶段 | 剧情走向 | 对应任务 |
|---|---|---|
| 把街头合作变成可持续的组织（1965—1967） | Robert首先看到Simone的组织能力。成立PLP之后，他不断将宣言变为会议记录、纪律、账目与可兑现的公共责任，直到Trey入狱迫使他从行政工作走向最高领导。 | M09、M12、M13、M15、M19、M20、M21 |
| 第一次领导，被真实案件与政治追诉夹住（1968—1970） | Robert追问袭击由谁授权。Ed流亡后，他与Franklin、Evelyn重组领导层。Franklin死亡后的恐惧导致党内犯罪。Harrington把合法调查与政治指控连接起来，Robert既不能为组织声誉否认受害者，也无法在持续司法压力下维持全部行政工作。 Audrey与Robert的长期信任贯穿证据整理、法律声援和对真实伤害的追责。 | M28、M32、M35、M38、M39、M40、M41、M42、M46 |
| 回到组织，却回不到原来的位置（1970—1971） | Trey归来、访华并驱逐Ed之后，Robert再度被捕及获释。他发现组织已经重新围绕Trey运转；制度与选举方案在Two Lines被否决，他开始记录历史，但仍留在New Carthage。 | M47、M48、M49、M50、M51、M52 |
| 不是重夺胜利，而是再次承担（1972） | Trey死亡后，幸存干部与Simone请Robert回到领导位置。他不借此推翻此前大会，也不能继承Trey的精神权威；最后革命要求他协调许多仍拥有独立诉求的力量。 Audrey以长期合作的独立盟友身份直接参与最后协商。 | M59、M60、M61、M62、M63 |
| 由创始人结束组织，走向写作（1972及以后） | 五路线都汇入M64。Robert的最后工作是资产、人员和公共服务交代，而不是证明自己从来正确。只有完成这项责任，他才在Fade Out真正离开政治核心。 | M64、E01 |

**最终去向：** Robert不会在Two Lines后离城。Trey死后，他第二次领导组织，尊重已有决议并尽力保护居民；组织最终覆灭，他才在E01前往好莱坞。R4让其政治方案获得实践，但不改变这个固定归宿。

### SL05 — Leon与Hargrove / 战争、爱国主义与国家暴力

从州武装在校门前的出现，读到一个普通青年参军、返乡和组织老兵互助的经历。Leon不是运动的被动符号，他的就业、医疗与家庭需要逐步成为全城性政治危机。

| 阶段 | 剧情走向 | 对应任务 |
|---|---|---|
| 军队是希望，也是公共权力（1963—1966） | Hargrove最初作为州武装领导人进入平权事件。几年后Leon把参军视为收入、技能和离开街头的机会，这种私人选择与国家战争动员同时发生。 | M01、M07、M08 |
| 利润流向城市，代价落在家庭（1967—1969） | 军工企业增长与Leon寄回的经历形成对照。返乡以后，他面对的不是立即兑现的荣誉，而是就业、医疗与难以解释的战争变化；修理厂给了他重新联结他人的空间。 | M23、M29 |
| 战争语言回到国内街道（1969—1970） | Blackwood的军事灾难与校园枪击把国家暴力带回生活现场。Leon在学生和居民中看见与自己不同、却能互相理解的处境，老兵组织开始走出孤立的个人求助。 | M34、M45、M46 |
| 营地把多年互助集中到一处（1972） | Trey死亡后，Robert临时领导与Leon的独立运动相接。帐篷城市依靠工人、诊所、合作社和居民网络运行，清除行动使老兵诉求成为整座城市无法回避的问题。 | M59、M60、M61、M62、M63 |
| 运动结束以后，老兵仍需生活（1972及以后） | 五种革命高点对老兵网络造成不同后果。阅读R2时关注联盟诉求差异，阅读R5时关注居民保护与军事介入；M64和E08则提醒，政治组织消失并不取消医疗、住房与工作。 | M64、E08 |

**最终去向：** Second Bonus March遭清除后，老兵运动与城市革命汇合。R2关注群众联盟如何裂化，R5呈现国家级干预；其他路线同样改变老兵网络的去向。Simone存活，但运动的诉求不因组织终结就自动得到满足。

### SL06 — Simone与Bellandi家族 / 革命权力与个人权力的分离

从Clarence的独立社区服务网络出发，经由政治合作接触Bellandi家族，再读到市政资源、重建产权和革命之后的私人影响力。Clarence是Simone的最初联系人；家族与黑人建制派网络各自独立，保持密切合作，也各有社会基础和政治诉求。

| 阶段 | 剧情走向 | 对应任务 |
|---|---|---|
| 先认识能接电话的人（1965—1967） | M04先由Clarence以独立社区组织者身份安排工作与联络，Simone借此认识地方力量之间的合作；M22由他引介Bellandi家族和市政核心，正式市政合作才展开。 | M04、M05、M22、M23 |
| 自主社区开始触及旧机器的利益（1969） | Blackwood的繁荣扩大公共服务，也改变商业、土地和选民关系。灾难发生以后，家族的快速重建方案让Simone必须面对即时住房与长期所有权之间的困难选择。 | M33、M34、M35、M36、M37 |
| 群众离开，也可能重新依赖私人关系（1969—1972） | 地下经济扩张期间的伤害使公共信任下降，第二共同体又试图恢复自主。Black Winter公开时，家族不同成员对证据、改革与自身利益采取不同立场，Simone必须分别判断。 | M43、M53、M58 |
| 在革命高点中重新定位地方权力（1972） | M63以后，可分别阅读五条路线。R3聚焦资本、产权与自治经济，R4聚焦传统机器与联合政府，R5则让地方关系进入国家级危机；这些关系不会统一归到Hale之下。 | M63 |
| 组织没了，个人的电话仍有人接（1972及以后） | M64结束统一组织。特赦、未被定罪和权力掮客分别属于可能组合的法律及社会结果，不是必然先后顺序。Simone必须决定，自己留下的影响是为居民打开空间，还是重新让所有事务依赖少数中间人。 | M64、E04、E05、E06、E08 |

**最终去向：** 统一PLP最终覆灭，Simone却可能凭借法律和解与长期关系继续拥有权力。E06的掮客身份不等于革命成功，也不是所有路线的必然归宿；E04、E05等法律处境可以与社会身份组合。

### SL07 — Trey与Hale / 社会主义共同体与联邦反情报体系

把Hale从有组织犯罪调查转向政治调查的变化，与Trey及共同体的发展并列阅读。重点是不同社会力量如何因自治、公开组织和证据揭露形成冲突，而不是让一个探员创造所有社会问题。

| 阶段 | 剧情走向 | 对应任务 |
|---|---|---|
| 调查犯罪，开始接触政治力量（1965—1967） | Hale最初并非以革命对手形象出现。随着PLP公开监督执法、建设服务并获得全国关注，调查对象逐渐从具体犯罪转为整个能够动员居民的组织。 | M06、M12、M14、M15、M16、M20、M21 |
| 真正的威胁来自独立社会能力（1967—1969） | 医学调查面对既有机构的阻力，Blackwood的繁荣则证明居民可以部分脱离旧资本和政治机器。两者各有独立起源，后来才因政治风险与掩盖利益发生交集。 | M24、M25、M28、M31、M32、M33、M34 |
| 渗透利用裂缝，组织也制造自己的伤害（1969—1970） | Franklin遇害与O'Connor长期存在构成政治迫害线。随后线人恐慌、真实犯罪与司法危机表明，外部干预会加深内部矛盾，但不能解释或免除所有人的责任。 | M37、M38、M39、M40、M41、M42、M43 |
| 重建与公开，把秘密带回公共视野（1970—1972） | Trey重建政治方向，第二共同体扩大自主能力；Vivian完成医学揭露，档案也终于证明O'Connor身份。M57与M58把私人背叛、公共责任与跨机构关系分别展示。 | M47、M48、M49、M53、M55、M56、M57、M58 |
| 曝光没有提供一次性的最终胜利（1972） | Trey死亡不能自动被归入同一阴谋。Robert与Simone仍须面对继承危机和老兵运动；M63的不同路线决定公开冲突达到怎样的规模，而不补定总统知情程度与军事授权。 | M59、M61、M62、M63 |
| 一个执行者的结局，不是整个历史的结局（1972及以后） | Hale可能晋升、受调查、失去职位或在虚构冲突中死亡，这些仍是可变方向。无论哪种，统一PLP最终结束，政治记忆、公共制度和受害者工作继续留在城市。 | M64、E08 |

**最终去向：** Black Winter可以曝光，Hale个人命运也可变化，但政治镇压体系不会因此自动消失。Franklin之死与O'Connor背叛属于其中重要一线；Trey死于街头犯罪相关事件，不默认由Hale策划。

<!-- NARRATIVE_EXPANSION_END -->
`,Ln={class:`filter-row`},Rn=[`href`],zn=[`href`],Bn=[`href`],Vn=[`href`],Hn=[`innerHTML`],Un=e(u({__name:`DocumentView`,setup(e){let u=l(()=>Fn.sanitize(z.parse(In,{async:!1})).replaceAll(`src="public/`,`loading="lazy" decoding="async" width="1600" height="900" src="${i(``)}`).replace(/href="#([^"]+)"/g,`href="#/document#doc-$1"`).replace(/id="([^"]+)"/g,`id="doc-$1"`));function f(){window.print()}return(e,l)=>(n(),a(s,null,[o(d,{eyebrow:`THE NARRATIVE BIBLE / 完整叙事`,title:`剧情文档`,english:`Narrative Bible V5.0`,number:`E2`,intro:`完整人物设定、${t(r).missions.length}个候选任务、逐任务剧情扩写与历史索引。`},null,8,[`intro`]),c(`div`,Ln,[c(`a`,{class:`linked`,href:t(i)(`ALL_POWER_Narrative_Bible_V5.md`),download:``},`下载完整Markdown`,8,Rn),c(`a`,{class:`linked`,href:t(i)(`ALL_POWER_Foundations.md`),download:``},`下载基础文档`,8,zn),c(`a`,{class:`linked`,href:t(i)(`ALL_POWER_Gameplay_Systems_V1.md`),download:``},`下载资源机制提案`,8,Bn),c(`a`,{class:`linked`,href:t(i)(`ALL_POWER_Simone_Character_Design.md`),download:``},`下载主角视觉设计规范`,8,Vn),c(`button`,{class:`print-button`,onClick:f},`打印 / 保存PDF`)]),c(`div`,{class:`story document-body`,innerHTML:u.value},null,8,Hn)],64))}}),[[`__scopeId`,`data-v-ef2eb659`]]);export{Un as default};