
import { Elysia, t } from 'elysia'

const init = new Elysia();
init.get('/auth/query', ({ query }) => {

    const nombre = query.name
    const edad = query.edad

    return { message: `El usuario authenticado es ${nombre} y tiene ${edad} años` }
}, {
    query: t.Object({
        name: t.String(),
        edad: t.Numeric()
    }),
    response: t.Object({
        message: t.String()
    })
})

// Usando params
init.get('/auth/params/:name/:edad', ({ params }) => {

    const nombre = params.name
    const edad = params.edad

    return { message: `El usuario authenticado es ${nombre} y tiene ${edad} años` }
}, {
    params: t.Object({
        name: t.String(),
        edad: t.Numeric()
    }),
    response: t.Object({
        message: t.String()
    })
})



export const auth = init