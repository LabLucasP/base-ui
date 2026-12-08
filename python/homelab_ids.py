"""IDs do homelab: `<tag>-<8 hexadecimais aleatórios>` (documento de padronização §4.6).

Cópia única para as apps Python (midia, assistente). Mesmos casos de teste de
contracts/id-vectors.json. Não altere aqui sem alterar ids/ids.ts.
"""
import re
import secrets

ID_PATTERN = re.compile(r'^[a-z]{2,4}-[0-9a-f]{8}$')
TAG_PATTERN = re.compile(r'^[a-z]{2,4}$')


def assert_tag(tag):
    if not isinstance(tag, str) or not TAG_PATTERN.match(tag):
        raise ValueError(f'Tag de ID inválida: {tag!r} (use 2 a 4 letras minúsculas).')


def new_id(tag):
    assert_tag(tag)
    return f'{tag}-{secrets.token_hex(4)}'


def new_unique_id(tag, exists, attempts=5):
    for _ in range(attempts):
        candidate = new_id(tag)
        if not exists(candidate):
            return candidate
    raise RuntimeError(f'Não foi possível gerar um ID único para {tag!r} após {attempts} tentativas.')


def parse_id(text):
    """Normaliza (espaços, maiúsculas) e valida. Devolve (tag, hash, id) ou None."""
    value = str(text or '').strip().lower()
    if not ID_PATTERN.match(value):
        return None
    tag, hash_ = value.split('-')
    return tag, hash_, value
