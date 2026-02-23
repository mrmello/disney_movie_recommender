export class MovieService {
    async getAll() {
        const data = await fetch('./data/disneyMovies.json');
        return await data.json();
    }

    async getById(id) {
        const data = await this.getAll();
        return data.find(d => d.id === id);
    }

    async getByIds(ids) {
        const data = await this.getAll();
        return data.filter(d => ids.includes(d.id));
    }
}
