import { createBrowserHistory, createMemoryHistory } from 'history';

const canUseDOM = typeof window !== 'undefined';

const history = canUseDOM ? createBrowserHistory() : createMemoryHistory();

// Minimal router used by app.js and Link. Calls the listener once with the
// current location, then on every push/pop.
const Location = {
  listen(callback) {
    const listener = ({ location }) => callback(location);
    const unlisten = history.listen(listener);
    listener({ location: history.location });
    return unlisten;
  },

  pushState(state, path) {
    history.push(path, state);
  },
};

export default Location;
