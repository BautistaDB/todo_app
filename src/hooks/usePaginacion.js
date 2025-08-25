import { useEffect, useMemo, useState, useTransition } from "react";

export function usePaginacion(
  urlBase,
  { paginaInicial, offset, cache, extraSearchParams } = {}
) {
  const searchParams = useMemo(
    () => new URLSearchParams(extraSearchParams),
    [extraSearchParams]
  );
  const [pendiente, startTransition] = useTransition();
  const [pagina, setPagina] = useState(paginaInicial ?? 1);
  const [ultimaPagina, setUltimaPagina] = useState();
  const [data, setData] = useState(cache ?? []);

  useEffect(() => {
    startTransition(() => {
      searchParams.set("_page", pagina);
      searchParams.set("_per_page", offset ?? 5); //json server solo acepta _limit??
      return fetch(urlBase + "?" + searchParams.toString())
        .then((res) => res.json())
        .then(({ last, data }) =>
          startTransition(() => {
            setData(data);
            setUltimaPagina(last);
          })
        );
    });
  }, [pagina, offset, urlBase, searchParams]);

  function siguiente() {
    if (pagina < ultimaPagina) {
      setPagina(pagina + 1);
    }
  }

  function anterior() {
    if (pagina > 1) {
      setPagina(pagina - 1);
    }
  }

  function haySiguiente() {
    return pagina < ultimaPagina;
  }

  function hayAnterior() {
    return pagina > 1;
  }

  function irAPagina(num) {
    if (num >= 1 && num <= ultimaPagina) {
      setPagina(num);
    }
  }

  return {
    data,
    pagina,
    offset,
    pendiente,
    ultimaPagina,
    siguiente,
    haySiguiente,
    anterior,
    hayAnterior,
    irAPagina,
  };
}
