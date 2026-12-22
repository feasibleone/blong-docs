import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{i as t,r as n}from"./Card-BboGH8jL.js";var r,i,a,o,s;function c(){return(c=e((()=>{t(),r={title:`Widgets/TableWidget`,component:n,parameters:{layout:`padded`,docs:{description:{component:"`TableWidget` stories — the card grid view (`@@D-1316`).\n\nThe API docs page is the first consumer: one card per namespace from the generated inventory,\nwith the link opening that namespace's Swagger UI in a new tab. The columns here mirror what the\n`blong.doc` model declares, so the story shows the label/value pairs and the link cell together."}}},tags:[`autodocs`]},i={title:``,type:`array`,widget:{type:`table`,view:`grid`,keyField:`docName`,columns:[`docName`,`docRealm`,`docDeployment`,`docVersion`,`docUrl`]},items:{properties:{docName:{title:`Namespace`,filter:!0,sort:!0},docRealm:{title:`Realm`},docDeployment:{title:`Deployment`},docVersion:{title:`Realm version`},docUrl:{title:`API docs`,widget:{type:`link`,label:`Open API docs`}}}}},a=()=>void 0,o={args:{name:`doc`,schema:i,value:[{docName:`access`,docRealm:`access`,docDeployment:`core`,docVersion:`1.2.0`,docUrl:`/documentation/access`},{docName:`marine`,docRealm:`marine`,docDeployment:`marine`,docVersion:`1.4.0`,docUrl:`/documentation/marine`},{docName:`blong`,docRealm:`blong`,docDeployment:`core`,docVersion:`1.0.0`,docUrl:`/documentation/blong`}],onChange:a,onBlur:a,readOnly:!0}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'doc',
    schema: docSchema,
    value: [{
      docName: 'access',
      docRealm: 'access',
      docDeployment: 'core',
      docVersion: '1.2.0',
      docUrl: '/documentation/access'
    }, {
      docName: 'marine',
      docRealm: 'marine',
      docDeployment: 'marine',
      docVersion: '1.4.0',
      docUrl: '/documentation/marine'
    }, {
      docName: 'blong',
      docRealm: 'blong',
      docDeployment: 'core',
      docVersion: '1.0.0',
      docUrl: '/documentation/blong'
    }],
    onChange: noop,
    onBlur: noop,
    readOnly: true
  }
}`,...o.parameters?.docs?.source}}},s=[`Grid`]})))()}c();export{o as Grid,s as __namedExportsOrder,r as default};