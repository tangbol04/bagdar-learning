// Tab numbers select cookie namespaces, never roles or account identities.
export const accountTab = url => {
 const tab = url.searchParams.get('account');
 return tab === '2' || tab === '3' ? tab : '1';
};
export const accountHome = tab => tab === '2' || tab === '3' ? '/?account='+tab : '/';
