import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BbeNlDUO.js";import{t as r}from"./jsx-runtime-BB9-612F.js";import{n as i,t as a}from"./BlobImage-ku3eJTGr.js";import{n as o,r as s}from"./dispatch-BrSjSAOv.js";function c(e){let[t,n]=l.useState(e.value??null);return(0,u.jsx)(a,{...e,value:t,onChange:e=>n(e)})}var l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{l=t(n(),1),o(),i(),u=r(),d={title:`Components/BlobImage`,component:a,parameters:{layout:`padded`,docs:{description:{component:"`BlobImage` stories — a stored picture, the name it stands for, and the dialog that replaces it.\n\nThe picture is a `data:` URI rather than a `blob://` reference: a storybook has no store behind it,\nand the resolver leaves such a value alone — which is what a page shows when somebody pastes a link\n(`@@D-842`).\n\n`Editable` is the box as a form draws it: the overlay is invisible until the pointer is over it, which\nis the whole affordance. `ChangeDialog` opens it, so the four ways a photograph arrives — upload, link,\ncapture, paste — and the metadata beside the preview are visible without a click."}}},tags:[`autodocs`]},f=`data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI5NiIgaGVpZ2h0PSI5NiIgdmlld0JveD0iMCAwIDk2IDk2Ij48cmVjdCB3aWR0aD0iOTYiIGhlaWdodD0iOTYiIGZpbGw9IiMzZjZkOGMiLz48Y2lyY2xlIGN4PSI0OCIgY3k9IjM2IiByPSIxOCIgZmlsbD0iI2Q5ZTZlZiIvPjxwYXRoIGQ9Ik0xMiA5NmMwLTIyIDE2LTM0IDM2LTM0czM2IDEyIDM2IDM0eiIgZmlsbD0iI2Q5ZTZlZiIvPjwvc3ZnPg==`,p={args:{value:null,name:`Jane Doe`,size:96}},m={args:{value:f,name:`Jane Doe`,size:96}},h={args:{value:f,name:`Jane Doe`,size:140,editable:!0,namespace:`party`},render:e=>(0,u.jsx)(c,{...e})},g={args:{value:null,name:`Jane Doe`,size:140,editable:!0,namespace:`party`},render:e=>(0,u.jsx)(c,{...e})},_={args:{value:f,name:`Jane Doe`,size:140,editable:!0,namespace:`party`},render:e=>(0,u.jsx)(c,{...e}),play:async({canvas:e,userEvent:t})=>{let n=await e.findByRole(`button`,{name:`Change photograph`},{timeout:5e3});await t.click(n)}},v={args:{value:`blob://party/jane-doe`,name:`Jane Doe`,size:140,editable:!0,namespace:`party`},render:e=>(0,u.jsx)(c,{...e}),decorators:[s({blobBlobGet:()=>Promise.resolve({key:`jane-doe`,namespace:`party`,uri:`blob://party/jane-doe`,contentType:`image/png`,size:184320,createdAt:new Date(0).toISOString(),originalFilename:`jane-doe.png`,scopes:[`anonymous`],scopeMode:`any`,state:`stored`,temporary:!1})})],play:async({canvas:e,userEvent:t})=>{let n=await e.findByRole(`button`,{name:`Change photograph`},{timeout:5e3});await t.click(n)}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    value: null,
    name: 'Jane Doe',
    size: 96
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    value: PICTURE,
    name: 'Jane Doe',
    size: 96
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    value: PICTURE,
    name: 'Jane Doe',
    size: 140,
    editable: true,
    namespace: 'party'
  },
  render: args => <Live {...args} />
}`,...h.parameters?.docs?.source},description:{story:`The box in a form: the edit affordance appears on hover, and a click opens the dialog.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    value: null,
    name: 'Jane Doe',
    size: 140,
    editable: true,
    namespace: 'party'
  },
  render: args => <Live {...args} />
}`,...g.parameters?.docs?.source},description:{story:`Nothing chosen yet — the same box and the same affordance, over the placeholder.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    value: PICTURE,
    name: 'Jane Doe',
    size: 140,
    editable: true,
    namespace: 'party'
  },
  render: args => <Live {...args} />,
  play: async ({
    canvas,
    userEvent
  }) => {
    // The decorator's \`App\` mounts the story a tick after the canvas exists, and a \`getBy\` read
    // then finds an empty wrapper — the button is awaited instead of read, with room for a
    // runner whose first mount is slower than a dev server's (\`@@F-912\`).
    const change = await canvas.findByRole('button', {
      name: 'Change photograph'
    }, {
      timeout: 5000
    });
    await userEvent.click(change);
  }
}`,..._.parameters?.docs?.source},description:{story:"The dialog a click opens, for a picture the page holds as a `data:` URI.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'blob://party/jane-doe',
    name: 'Jane Doe',
    size: 140,
    editable: true,
    namespace: 'party'
  },
  render: args => <Live {...args} />,
  decorators: [withDispatch({
    blobBlobGet: () => Promise.resolve({
      key: 'jane-doe',
      namespace: 'party',
      uri: 'blob://party/jane-doe',
      contentType: 'image/png',
      size: 184_320,
      createdAt: new Date(0).toISOString(),
      originalFilename: 'jane-doe.png',
      scopes: ['anonymous'],
      scopeMode: 'any',
      state: 'stored',
      temporary: false
    })
  })],
  play: async ({
    canvas,
    userEvent
  }) => {
    // The affordance arrives with the decorator's mount, exactly as the story above (\`@@F-912\`).
    const change = await canvas.findByRole('button', {
      name: 'Change photograph'
    }, {
      timeout: 5000
    });
    await userEvent.click(change);
  }
}`,...v.parameters?.docs?.source},description:{story:`The same dialog for a stored photograph — the metadata is the store's record.

A storybook has no store to serve the bytes, so the preview falls back to the person's initials; the
record still says what the file is called, how big it is and when it arrived.`,...v.parameters?.docs?.description}}},y=[`Initials`,`Picture`,`Editable`,`EditableEmpty`,`ChangeDialog`,`ChangeStored`]})))()}b();export{_ as ChangeDialog,v as ChangeStored,h as Editable,g as EditableEmpty,p as Initials,m as Picture,y as __namedExportsOrder,d as default};