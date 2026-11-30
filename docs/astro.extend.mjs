// What this package adds to the documentation site: the reference of its API, written by TypeDoc from the source.
import starlightTypeDoc, { typeDocSidebarGroup } from 'starlight-typedoc'

export default {
  plugins: [
    starlightTypeDoc({
      entryPoints: ['../src/index.ts'],
      tsconfig: '../tsconfig.json',
      output: 'reference',
      sidebar: { label: 'Reference', collapsed: false },
      typeDoc: {
        // The README is not part of the reference: the guide and the home page say what it says
        readme: 'none',
        excludeExternals: true,
        skipErrorChecking: true,
        excludePrivate: true,
        excludeProtected: true,
        excludeInternal: true,
        sort: ['source-order'],
        kindSortOrder: [
          'Reference',
          'Project',
          'Module',
          'Namespace',
          'Enum',
          'EnumMember',
          'Class',
          'Interface',
          'TypeAlias',
          'Constructor',
          'Property',
          'Variable',
          'Function',
          'Accessor',
          'Method',
        ],
        categorizeByGroup: true,
        categoryOrder: ['Validators', 'Formatters', 'DateTime', 'Schemas', '*'],
      },
    }),
  ],
  sidebar: [typeDocSidebarGroup],
}
